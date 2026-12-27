import { NextResponse } from "next/server";
import { z } from "zod";
import { saveNewsletterSubscriber } from "@/lib/firestore";

const NewsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254),
  source: z.string().trim().max(80).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request." },
      { status: 400 }
    );
  }

  const parsed = NewsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please enter a valid email address.",
      },
      { status: 400 }
    );
  }

  try {
    const result = await saveNewsletterSubscriber(
      parsed.data.email,
      parsed.data.source || "website"
    );

    if (result.alreadySubscribed) {
      return NextResponse.json({
        ok: true,
        storageMode: result.storageMode,
        message: "This email address is already subscribed to AuraPosture.",
      });
    }

    return NextResponse.json({
      ok: true,
      storageMode: result.storageMode,
      message:
        "You're subscribed! Look out for your next ergonomics guide this Sunday.",
    });
  } catch (error) {
    console.error("[API newsletter] Firestore error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to complete your subscription right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
