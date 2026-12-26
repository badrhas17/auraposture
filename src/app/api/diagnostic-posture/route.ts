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
          "Trop de demandes rapprochées. Patientez une minute avant de relancer un diagnostic.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps de requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = PostureDiagnosticInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Veuillez répondre correctement aux 5 questions du bilan.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const result = await generatePostureRoutine(parsed.data);

    // Enregistrement anonymisé optionnel dans Cloud Firestore (non bloquant)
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
            "Le service de diagnostic Gemini n'est pas encore configuré sur cet environnement (variable serveur GEMINI_API_KEY manquante).",
        },
        { status: 503 }
      );
    }

    console.error("[API diagnostic-posture] Erreur :", error);
    return NextResponse.json(
      {
        error:
          "Impossible de générer votre routine personnalisée pour le moment. Réessayez dans quelques instants.",
      },
      { status: 502 }
    );
  }
}
