import { NextResponse } from "next/server";
import { z } from "zod";
import { saveNewsletterSubscriber } from "@/lib/firestore";

const NewsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse e-mail valide.")
    .max(254),
  source: z.string().trim().max(80).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = NewsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Veuillez saisir une adresse e-mail valide.",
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
        message: "Cette adresse est déjà inscrite à la lettre AuraPosture.",
      });
    }

    return NextResponse.json({
      ok: true,
      storageMode: result.storageMode,
      message:
        result.storageMode === "firestore"
          ? "Inscription confirmée ! Rendez-vous dimanche pour votre premier guide ergonomie."
          : "Inscription validée en mode local (connectez Cloud Firestore pour la persistance en production).",
    });
  } catch (error) {
    console.error("[API newsletter] Erreur Firestore :", error);
    return NextResponse.json(
      {
        error:
          "Impossible d'enregistrer votre inscription pour le moment. Réessayez plus tard.",
      },
      { status: 500 }
    );
  }
}
