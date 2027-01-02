import { NextResponse } from "next/server";
import { z } from "zod";
import { listArticleComments, saveArticleComment } from "@/lib/firestore";

const RATE_LIMIT_WINDOW_MS = 5 * 60_000;
const RATE_LIMIT_MAX_COMMENTS = 5;
const commentRateLimit = new Map<string, { count: number; resetAt: number }>();

function checkCommentRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const current = commentRateLimit.get(clientKey);
  if (!current || current.resetAt <= now) {
    commentRateLimit.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }
  if (current.count >= RATE_LIMIT_MAX_COMMENTS) {
    return false;
  }
  current.count += 1;
  return true;
}

const SLUG_REGEX = /^[a-z0-9-]+$/i;

function sanitizePlainText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

const CreateCommentSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .regex(SLUG_REGEX, "Invalid article identifier."),
  authorName: z
    .string()
    .trim()
    .min(2, "Please enter a name (at least 2 characters).")
    .max(60, "Name must be 60 characters or fewer."),
  body: z
    .string()
    .trim()
    .min(5, "Please write a comment of at least 5 characters.")
    .max(1200, "Comment must be 1,200 characters or fewer."),
  website: z.string().optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim() || "";

  if (!slug || !SLUG_REGEX.test(slug)) {
    return NextResponse.json(
      { error: "Valid article slug is required." },
      { status: 400 }
    );
  }

  const result = await listArticleComments(slug);
  return NextResponse.json({
    comments: result.comments,
    storageMode: result.storageMode,
  });
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";

  if (!checkCommentRateLimit(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many comments submitted in a short period. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = CreateCommentSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please fill in your name and comment.",
      },
      { status: 400 }
    );
  }

  // Honeypot spam trap: silently acknowledge bots without storing
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      comment: null,
      message: "Thank you for your comment.",
    });
  }

  const cleanAuthor = sanitizePlainText(parsed.data.authorName);
  const cleanBody = sanitizePlainText(parsed.data.body);

  if (cleanAuthor.length < 2 || cleanBody.length < 5) {
    return NextResponse.json(
      { error: "Please enter plain text without HTML tags." },
      { status: 400 }
    );
  }

  try {
    const saved = await saveArticleComment({
      slug: parsed.data.slug,
      authorName: cleanAuthor,
      body: cleanBody,
    });

    return NextResponse.json(
      {
        ok: true,
        comment: saved.comment,
        storageMode: saved.storageMode,
        message:
          saved.storageMode === "firestore"
            ? "Thank you! Your comment has been published."
            : "Thank you for sharing! Your comment is shown below in preview mode while permanent database sync is being connected.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API comments] Error:", error);
    return NextResponse.json(
      { error: "Unable to publish your comment right now. Please try again." },
      { status: 500 }
    );
  }
}
