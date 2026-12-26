import { GoogleGenAI, Type } from "@google/genai";
import { z } from "zod";

export const PostureDiagnosticInputSchema = z.object({
  sittingHours: z.enum(["moins-4h", "4-6h", "6-8h", "plus-8h"]),
  painAreas: z
    .array(
      z.enum([
        "nuque-cervicales",
        "epaules-trapezes",
        "haut-du-dos",
        "lombaires",
        "poignets-avant-bras",
        "prevention",
      ])
    )
    .min(1, "Sélectionnez au moins une zone ou l'option prévention.")
    .max(6),
  workstation: z.enum([
    "laptop-seul",
    "ecran-chaise-standard",
    "ergonomique-assis-debout",
    "poste-improvise",
  ]),
  activityLevel: z.enum(["sedentaire", "modere", "regulier"]),
  painTiming: z.enum(["matin", "milieu-journee", "fin-journee", "prevention"]),
});

export type PostureDiagnosticInput = z.infer<typeof PostureDiagnosticInputSchema>;

export const StretchExerciseSchema = z.object({
  name: z.string(),
  targetArea: z.string(),
  duration: z.string(),
  frequency: z.string(),
  steps: z.array(z.string()).min(2),
  breathingTip: z.string(),
});

export const PostureRoutineSchema = z.object({
  summary: z.string(),
  postureProfile: z.string(),
  vigilanceLevel: z.enum(["Prévention", "Modéré", "Prioritaire"]),
  estimatedDurationMinutes: z.number().int().min(3).max(20),
  exercises: z.array(StretchExerciseSchema).min(3).max(6),
  ergonomicAdjustments: z.array(z.string()).min(3).max(5),
  medicalDisclaimer: z.string(),
});

export type PostureRoutine = z.infer<typeof PostureRoutineSchema>;

const LABELS = {
  sittingHours: {
    "moins-4h": "Moins de 4 heures par jour",
    "4-6h": "Entre 4 et 6 heures par jour",
    "6-8h": "Entre 6 et 8 heures par jour",
    "plus-8h": "Plus de 8 heures par jour",
  },
  painAreas: {
    "nuque-cervicales": "Nuque et cervicales",
    "epaules-trapezes": "Épaules et trapèzes",
    "haut-du-dos": "Haut et milieu du dos (dorsales)",
    lombaires: "Bas du dos (lombaires)",
    "poignets-avant-bras": "Poignets et avant-bras",
    prevention: "Aucune douleur majeure (démarche de prévention)",
  },
  workstation: {
    "laptop-seul": "Ordinateur portable posé directement sur le bureau",
    "ecran-chaise-standard": "Écran externe avec chaise de bureau standard",
    "ergonomique-assis-debout": "Chaise ergonomique et/ou bureau assis-debout",
    "poste-improvise": "Poste improvisé (table à manger, canapé)",
  },
  activityLevel: {
    sedentaire: "Peu actif (moins d'une séance par semaine)",
    modere: "Modéré (1 à 2 séances par semaine)",
    regulier: "Régulier (3 séances ou plus par semaine)",
  },
  painTiming: {
    matin: "Surtout le matin au réveil",
    "milieu-journee": "Dès le milieu de journée au travail",
    "fin-journee": "En fin de journée après plusieurs heures assises",
    prevention: "Pas de douleur marquée, je cherche une routine d'entretien",
  },
} as const;

export function buildDemoRoutine(input: PostureDiagnosticInput): PostureRoutine {
  const focusCervical =
    input.painAreas.includes("nuque-cervicales") ||
    input.painAreas.includes("epaules-trapezes") ||
    input.workstation === "laptop-seul";

  const focusLumbar =
    input.painAreas.includes("lombaires") ||
    input.sittingHours === "6-8h" ||
    input.sittingHours === "plus-8h";

  return {
    postureProfile:
      input.sittingHours === "plus-8h" || input.workstation === "poste-improvise"
        ? "Sédentarité prolongée avec surcharge posturale"
        : "Tension posturale liée au travail sur écran",
    vigilanceLevel:
      input.painAreas.includes("prevention") && input.painAreas.length === 1
        ? "Prévention"
        : input.sittingHours === "plus-8h"
          ? "Prioritaire"
          : "Modéré",
    estimatedDurationMinutes: 8,
    summary:
      "Votre profil indique un besoin prioritaire de décompression rachidienne et de relâchement des chaînes musculaires sollicitées en position assise. Réalisez cette routine douce 1 à 2 fois par jour sans jamais forcer jusqu'à la douleur aiguë.",
    exercises: [
      {
        name: focusCervical
          ? "Rétraction cervicale douce (double menton)"
          : "Ouverture thoracique sur dossier",
        targetArea: focusCervical ? "Nuque et cervicales hautes" : "Haut du dos et cage thoracique",
        duration: "60 secondes (8 répétitions lentes)",
        frequency: "Toutes les 2 heures devant l'écran",
        steps: [
          "Asseyez-vous au fond de votre chaise, pieds à plat au sol et regard horizontal.",
          "Reculez doucement le menton vers l'arrière comme pour allonger l'arrière du crâne vers le plafond, sans baisser la tête.",
          "Maintenez 4 secondes en relâchant les épaules, puis revenez lentement en position neutre.",
        ],
        breathingTip: "Expirez calmement pendant le recul du menton, inspirez au relâchement.",
      },
      {
        name: "Ouverture des pectoraux dans l'encadrement de porte",
        targetArea: "Épaules, trapèzes et chaîne antérieure",
        duration: "2 × 30 secondes",
        frequency: "Midi et fin de journée",
        steps: [
          "Placez vos avant-bras contre les montants d'une porte, coudes légèrement sous la hauteur des épaules.",
          "Avancez un pied doucement jusqu'à sentir un étirement agréable à l'avant des épaules.",
          "Gardez le buste grand, les côtes basses et le regard droit devant.",
        ],
        breathingTip: "Prenez 4 respirations profondes et lentes dans la cage thoracique.",
      },
      {
        name: focusLumbar
          ? "Mobilité bassin dos rond / dos creux (assis ou à quatre pattes)"
          : "Rotation thoracique assise",
        targetArea: focusLumbar ? "Lombaires et bassin" : "Colonne dorsale",
        duration: "90 secondes (10 cycles fluides)",
        frequency: "Fin de matinée et soir",
        steps: [
          "Assis sur le bord avant de votre chaise (ou à quatre pattes sur un tapis), placez vos mains sur vos cuisses.",
          "Basculez lentement le bassin vers l'avant en ouvrant la poitrine, puis enroulez doucement le bas du dos.",
          "Conservez un mouvement fluide, lent et parfaitement confortable.",
        ],
        breathingTip: "Inspirez en ouvrant le buste, expirez longuement en arrondissant le dos.",
      },
      {
        name: "Étirement des fléchisseurs de hanche (fente douce)",
        targetArea: "Psoas, hanches et soulagement lombaire",
        duration: "2 × 35 secondes par côté",
        frequency: "1 fois en fin de journée de travail",
        steps: [
          "Placez un genou au sol sur un coussin, l'autre pied bien à plat devant vous à 90°.",
          "Contractez légèrement le fessier du côté arrière et avancez le bassin de quelques centimètres en gardant le buste droit.",
          "Maintenez sans cambrer le bas du dos, puis changez de côté.",
        ],
        breathingTip: "Allongez l'expiration pour aider le psoas à se relâcher progressivement.",
      },
    ],
    ergonomicAdjustments: [
      input.workstation === "laptop-seul" || input.workstation === "poste-improvise"
        ? "Rehaussez votre ordinateur portable pour placer le haut de l'écran à hauteur des yeux, et utilisez un clavier ainsi qu'une souris externes."
        : "Vérifiez que le tiers supérieur de votre écran se situe à hauteur de vos yeux, à une distance d'environ un bras (50 à 70 cm).",
      "Réglez la hauteur d'assise afin que vos pieds reposent à plat au sol (ou sur un repose-pieds) avec des genoux ouverts à 90–100°.",
      "Programmez une micro-pause de 2 minutes toutes les 45 à 60 minutes pour vous lever, marcher et détendre votre regard.",
    ],
    medicalDisclaimer:
      "Ce diagnostic ergonomique est fourni à titre éducatif et préventif. En cas de douleur aiguë, persistante, nocturne, d'engourdissement ou de sciatique, consultez un médecin ou un kinésithérapeute.",
  };
}

export async function generatePostureRoutine(input: PostureDiagnosticInput): Promise<{
  routine: PostureRoutine;
  source: "gemini" | "demo";
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("GEMINI_API_KEY_MISSING");
    }
    return {
      routine: buildDemoRoutine(input),
      source: "demo",
    };
  }

  const ai = new GoogleGenAI({ apiKey });
  const primaryModel =
    process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const candidateModels = Array.from(
    new Set([
      primaryModel,
      "gemini-flash-lite-latest",
      "gemini-3.1-flash-lite",
      "gemini-flash-latest",
    ])
  );

  const painList = input.painAreas.map((area) => LABELS.painAreas[area]).join(", ");

  const prompt = `Tu es un spécialiste en ergonomie de poste de travail et en prévention posturale pour le média francophone AuraPosture.
Analyse le profil suivant et conçois une routine d'étirements douce, sécuritaire et personnalisée en français (sans jargon médical complexe, sans poser de diagnostic clinique).

Profil de l'utilisateur :
- Temps assis par jour : ${LABELS.sittingHours[input.sittingHours]}
- Zones de tensions ou objectifs : ${painList}
- Poste de travail / matériel : ${LABELS.workstation[input.workstation]}
- Activité physique hebdomadaire : ${LABELS.activityLevel[input.activityLevel]}
- Moment d'apparition des gênes : ${LABELS.painTiming[input.painTiming]}

Consignes strictes :
- Propose exactement 4 exercices doux, accessibles sans matériel spécifique (ou avec chaise/encadrement de porte).
- Chaque exercice doit inclure 3 étapes claires et un conseil de respiration.
- Propose exactement 3 ajustements ergonomiques concrets adaptés au matériel indiqué.
- Inclus un avertissement clair rappelant que ces conseils ne remplacent pas un professionnel de santé.
- Utilise un ton bienveillant, crédible et précis en français.`;

  const requestConfig = {
    temperature: 0.4,
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        postureProfile: { type: Type.STRING },
        vigilanceLevel: {
          type: Type.STRING,
          enum: ["Prévention", "Modéré", "Prioritaire"],
        },
        estimatedDurationMinutes: { type: Type.INTEGER },
        exercises: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              targetArea: { type: Type.STRING },
              duration: { type: Type.STRING },
              frequency: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              breathingTip: { type: Type.STRING },
            },
            required: [
              "name",
              "targetArea",
              "duration",
              "frequency",
              "steps",
              "breathingTip",
            ],
          },
        },
        ergonomicAdjustments: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        medicalDisclaimer: { type: Type.STRING },
      },
      required: [
        "summary",
        "postureProfile",
        "vigilanceLevel",
        "estimatedDurationMinutes",
        "exercises",
        "ergonomicAdjustments",
        "medicalDisclaimer",
      ],
    },
  };

  let lastError: unknown;
  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: requestConfig,
      });

      const text = response.text;
      if (!text) {
        throw new Error("EMPTY_GEMINI_RESPONSE");
      }

      const parsed = PostureRoutineSchema.parse(JSON.parse(text));
      return {
        routine: parsed,
        source: "gemini",
      };
    } catch (error) {
      lastError = error;
      const status =
        typeof error === "object" && error !== null && "status" in error
          ? Number((error as { status?: unknown }).status)
          : 0;
      if (status !== 503 && status !== 429 && status !== 404) {
        throw error;
      }
      console.warn(
        `[Gemini] Modèle ${model} indisponible (${status}), bascule sur le modèle de secours...`
      );
    }
  }

  throw lastError instanceof Error ? lastError : new Error("GEMINI_UNAVAILABLE");
}
