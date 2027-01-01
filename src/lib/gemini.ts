import { GoogleGenAI, Type } from "@google/genai";
import { z } from "zod";

export const PostureDiagnosticInputSchema = z.object({
  sittingHours: z.enum(["under-4h", "4-6h", "6-8h", "over-8h"]),
  painAreas: z
    .array(
      z.enum([
        "neck-cervical",
        "shoulders-traps",
        "upper-back",
        "lower-back",
        "wrists-forearms",
        "prevention",
      ])
    )
    .min(1, "Please select at least one tension area or prevention.")
    .max(6),
  workstation: z.enum([
    "laptop-only",
    "external-monitor-standard-chair",
    "ergonomic-sit-stand",
    "improvised-setup",
  ]),
  activityLevel: z.enum(["sedentary", "moderate", "regular"]),
  painTiming: z.enum(["morning", "midday", "end-of-day", "prevention"]),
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
  vigilanceLevel: z.enum(["Prevention", "Moderate", "Priority"]),
  estimatedDurationMinutes: z.number().int().min(3).max(20),
  exercises: z.array(StretchExerciseSchema).min(3).max(6),
  ergonomicAdjustments: z.array(z.string()).min(3).max(5),
  medicalDisclaimer: z.string(),
});

export type PostureRoutine = z.infer<typeof PostureRoutineSchema>;

const LABELS = {
  sittingHours: {
    "under-4h": "Less than 4 hours per day",
    "4-6h": "Between 4 and 6 hours per day",
    "6-8h": "Between 6 and 8 hours per day",
    "over-8h": "More than 8 hours per day",
  },
  painAreas: {
    "neck-cervical": "Neck & cervical spine",
    "shoulders-traps": "Shoulders & upper traps",
    "upper-back": "Upper & mid-back (thoracic)",
    "lower-back": "Lower back (lumbar)",
    "wrists-forearms": "Wrists & forearms",
    prevention: "No major pain (preventive care)",
  },
  workstation: {
    "laptop-only": "Laptop placed directly on the desk without a stand",
    "external-monitor-standard-chair": "External monitor with a standard desk chair",
    "ergonomic-sit-stand": "Ergonomic office chair and/or sit-stand desk",
    "improvised-setup": "Improvised setup (dining table, couch, or mobile)",
  },
  activityLevel: {
    sedentary: "Low activity (less than once per week)",
    moderate: "Moderate (1–2 workouts per week)",
    regular: "Regular (3+ workouts per week)",
  },
  painTiming: {
    morning: "Mostly in the morning upon waking",
    midday: "By midday during desk work",
    "end-of-day": "At the end of the workday after long sitting",
    prevention: "No specific timing — looking for daily maintenance",
  },
} as const;

export function buildDemoRoutine(input: PostureDiagnosticInput): PostureRoutine {
  const focusCervical =
    input.painAreas.includes("neck-cervical") ||
    input.painAreas.includes("shoulders-traps") ||
    input.workstation === "laptop-only";

  const focusLumbar =
    input.painAreas.includes("lower-back") ||
    input.sittingHours === "6-8h" ||
    input.sittingHours === "over-8h";

  return {
    postureProfile:
      input.sittingHours === "over-8h" || input.workstation === "improvised-setup"
        ? "Prolonged sitting with high postural load"
        : "Screen-related postural stiffness",
    vigilanceLevel:
      input.painAreas.includes("prevention") && input.painAreas.length === 1
        ? "Prevention"
        : input.sittingHours === "over-8h"
          ? "Priority"
          : "Moderate",
    estimatedDurationMinutes: 8,
    summary:
      "Your profile calls for gentle spinal decompression and targeted mobility to counteract long stretches of seated screen time. Perform this calm routine once or twice daily without pushing into sharp pain.",
    exercises: [
      {
        name: focusCervical
          ? "Gentle Chin Tucks (Cervical Retraction)"
          : "Seated Thoracic Chair Extension",
        targetArea: focusCervical ? "Neck & upper cervical spine" : "Upper back & rib cage",
        duration: "60 seconds (8 slow reps)",
        frequency: "Every 2 hours at your desk",
        steps: [
          "Sit tall at the back of your chair with feet flat on the floor and eyes level.",
          "Gently glide your chin straight back as if lengthening the crown of your head toward the ceiling, without tilting your chin down.",
          "Hold for 4 seconds while keeping your shoulders heavy and relaxed, then return smoothly to neutral.",
        ],
        breathingTip: "Exhale softly as you glide your chin back; inhale as you release.",
      },
      {
        name: "Doorway Pectoral & Shoulder Opener",
        targetArea: "Chest, shoulders & upper traps",
        duration: "2 × 30 seconds",
        frequency: "Midday and end of workday",
        steps: [
          "Place both forearms along the sides of a doorway with elbows slightly below shoulder height.",
          "Step one foot forward gently until you feel a comfortable stretch across the front of your chest and shoulders.",
          "Keep your ribs soft, neck long, and gaze straight ahead.",
        ],
        breathingTip: "Take 4 slow, deep breaths expanding the sides of your rib cage.",
      },
      {
        name: focusLumbar
          ? "Seated Pelvic Tilts (Cat-Cow Mobility)"
          : "Seated Thoracic Rotation",
        targetArea: focusLumbar ? "Lower back & pelvis" : "Mid-back & thoracic spine",
        duration: "90 seconds (10 smooth cycles)",
        frequency: "Late morning and evening",
        steps: [
          "Sit near the front edge of your chair with feet planted shoulder-width apart and hands resting on your thighs.",
          "Slowly rock your pelvis forward while lifting your chest, then gently round your lower back and tuck your tailbone.",
          "Keep the movement fluid, unhurried, and completely pain-free.",
        ],
        breathingTip: "Inhale as you open your chest; exhale steadily as you round your spine.",
      },
      {
        name: "Kneeling Hip Flexor Stretch",
        targetArea: "Hip flexors (psoas) & lumbar relief",
        duration: "2 × 35 seconds per side",
        frequency: "Once after finishing desk work",
        steps: [
          "Kneel with one knee on a folded towel or cushion and your front foot flat on the floor at a 90° angle.",
          "Lightly engage the glute of your back leg and shift your hips forward a few inches while keeping your torso upright.",
          "Avoid arching your lower back, hold steadily, then switch sides.",
        ],
        breathingTip: "Lengthen each exhale to allow the front of the hip to soften.",
      },
    ],
    ergonomicAdjustments: [
      input.workstation === "laptop-only" || input.workstation === "improvised-setup"
        ? "Elevate your laptop on a stand so the top third of the screen aligns with eye level, and pair it with an external keyboard and mouse."
        : "Check that the top edge of your monitor sits at eye level, roughly an arm's length (20–28 inches) away directly in front of you.",
      "Adjust chair height first so your feet rest flat on the floor (or on a footrest) with knees open to 90–100°.",
      "Set a subtle reminder to stand, walk, and reset your posture for 2 minutes every 45–60 minutes.",
    ],
    medicalDisclaimer:
      "This ergonomic assessment is for educational and preventive wellness purposes only. If you experience acute, persistent, nighttime, or radiating pain or numbness, consult a licensed physician or physical therapist.",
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

  const prompt = `You are a workplace ergonomics and posture-prevention specialist writing for the independent wellness publication AuraPostura.
Analyze the user profile below and design a gentle, safe, personalized stretching routine in clear, natural English (avoid clinical diagnoses and overly complex medical jargon).

User profile:
- Daily sitting time: ${LABELS.sittingHours[input.sittingHours]}
- Tension areas or goals: ${painList}
- Primary workstation setup: ${LABELS.workstation[input.workstation]}
- Weekly physical activity: ${LABELS.activityLevel[input.activityLevel]}
- Peak discomfort timing: ${LABELS.painTiming[input.painTiming]}

Strict requirements:
- Provide exactly 4 gentle exercises accessible without specialized gym equipment (a chair, floor mat, or doorway is fine).
- Each exercise must include 3 clear step-by-step instructions and 1 specific breathing cue.
- Provide exactly 3 practical workstation ergonomic adjustments tailored to their stated setup.
- Include a clear medical disclaimer reminding the reader that this does not replace professional medical advice.
- Use a calm, supportive, and authoritative editorial tone in English.`;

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
          enum: ["Prevention", "Moderate", "Priority"],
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
        `[Gemini] Model ${model} unavailable (${status}), falling back to next model...`
      );
    }
  }

  throw lastError instanceof Error ? lastError : new Error("GEMINI_UNAVAILABLE");
}
