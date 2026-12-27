import { NextResponse } from "next/server";
import {
  generatePostureRoutine,
  PostureDiagnosticInputSchema,
} from "@/lib/gemini";
import { savePostureDiagnosticLog } from "@/lib/firestore";

export const maxDuration = 30;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const current = rateLimitMap.get(clientKey);

  if (!current || current.resetAt <= now) {
    rateLimitMap.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many requests in a short period. Please wait a minute before starting another posture check.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = PostureDiagnosticInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please answer all 5 posture check questions.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const result = await generatePostureRoutine(parsed.data);

    // Optional anonymized logging in Cloud Firestore (non-blocking)
    void savePostureDiagnosticLog({
      ...parsed.data,
      usedGemini: result.source === "gemini",
    });

    return NextResponse.json({
      routine: result.routine,
      source: result.source,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "GEMINI_API_KEY_MISSING") {
      return NextResponse.json(
        {
          error:
            "The Gemini posture service is not yet configured in this environment (missing server-side GEMINI_API_KEY).",
        },
        { status: 503 }
      );
    }

    console.error("[API posture-check] Error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to generate your personalized routine right now. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}
