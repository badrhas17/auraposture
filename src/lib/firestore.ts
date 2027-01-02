import { cert, getApps, initializeApp, applicationDefault } from "firebase-admin/app";
import { FieldValue, getFirestore, type Firestore } from "firebase-admin/firestore";

let cachedDb: Firestore | null | undefined;

/**
 * Initialise Cloud Firestore côté serveur (Admin SDK).
 * - En production sur Firebase App Hosting / Cloud Run : utilise Application Default Credentials (ADC).
 * - En local : utilise FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL + FIREBASE_PRIVATE_KEY si renseignés.
 * - Si aucune configuration n'est présente : retourne null pour permettre un fonctionnement local sans blocage.
 */
export function getFirestoreDb(): Firestore | null {
  if (cachedDb !== undefined) {
    return cachedDb;
  }

  const projectId =
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.GOOGLE_CLOUD_PROJECT?.trim() ||
    process.env.GCLOUD_PROJECT?.trim();

  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

  const isGoogleCloudRuntime = Boolean(
    process.env.K_SERVICE ||
      process.env.FIREBASE_CONFIG ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS
  );

  if (!projectId && !isGoogleCloudRuntime) {
    cachedDb = null;
    return cachedDb;
  }

  try {
    const app =
      getApps()[0] ??
      (clientEmail && privateKey && projectId
        ? initializeApp({
            credential: cert({
              projectId,
              clientEmail,
              privateKey,
            }),
            projectId,
          })
        : isGoogleCloudRuntime
          ? initializeApp({
              credential: applicationDefault(),
              ...(projectId ? { projectId } : {}),
            })
          : null);

    if (!app) {
      cachedDb = null;
      return cachedDb;
    }

    cachedDb = getFirestore(app);
    return cachedDb;
  } catch (error) {
    console.warn("[Firestore] Initialisation ignorée (mode local sans identifiants) :", error);
    cachedDb = null;
    return cachedDb;
  }
}

export interface NewsletterSaveResult {
  saved: boolean;
  alreadySubscribed?: boolean;
  storageMode: "firestore" | "local-fallback";
}

export async function saveNewsletterSubscriber(
  email: string,
  source = "website"
): Promise<NewsletterSaveResult> {
  const normalizedEmail = email.trim().toLowerCase();
  const db = getFirestoreDb();

  if (!db) {
    return {
      saved: true,
      storageMode: "local-fallback",
    };
  }

  const docId = Buffer.from(normalizedEmail).toString("base64url");
  const docRef = db.collection("newsletter_subscribers").doc(docId);
  const existing = await docRef.get();

  if (existing.exists) {
    return {
      saved: true,
      alreadySubscribed: true,
      storageMode: "firestore",
    };
  }

  await docRef.set({
    email: normalizedEmail,
    source,
    status: "active",
    createdAt: FieldValue.serverTimestamp(),
  });

  return {
    saved: true,
    alreadySubscribed: false,
    storageMode: "firestore",
  };
}

export async function savePostureDiagnosticLog(payload: {
  sittingHours: string;
  painAreas: string[];
  workstation: string;
  activityLevel: string;
  painTiming: string;
  usedGemini: boolean;
}): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  try {
    await db.collection("posture_diagnostics").add({
      ...payload,
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch (error) {
    console.warn("[Firestore] Unable to log anonymized diagnostic:", error);
  }
}

export interface ArticleCommentRecord {
  id: string;
  slug: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export async function listArticleComments(slug: string): Promise<{
  comments: ArticleCommentRecord[];
  storageMode: "firestore" | "unconfigured";
}> {
  const db = getFirestoreDb();
  if (!db) {
    return { comments: [], storageMode: "unconfigured" };
  }

  try {
    const snapshot = await db
      .collection("comments")
      .where("slug", "==", slug)
      .where("status", "==", "approved")
      .orderBy("createdAt", "desc")
      .limit(50)
      .get();

    const comments: ArticleCommentRecord[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      const ts = data.createdAt?.toDate?.() as Date | undefined;
      return {
        id: doc.id,
        slug: String(data.slug || slug),
        authorName: String(data.authorName || "Reader"),
        body: String(data.body || ""),
        createdAt: ts ? ts.toISOString() : new Date().toISOString(),
      };
    });

    return { comments, storageMode: "firestore" };
  } catch (error) {
    console.warn("[Firestore] Unable to load article comments:", error);
    return { comments: [], storageMode: "firestore" };
  }
}

export async function saveArticleComment(input: {
  slug: string;
  authorName: string;
  body: string;
}): Promise<{
  comment: ArticleCommentRecord;
  storageMode: "firestore" | "unconfigured";
}> {
  const db = getFirestoreDb();
  const nowIso = new Date().toISOString();

  if (!db) {
    return {
      comment: {
        id: `preview-${Date.now()}`,
        slug: input.slug,
        authorName: input.authorName,
        body: input.body,
        createdAt: nowIso,
      },
      storageMode: "unconfigured",
    };
  }

  const docRef = await db.collection("comments").add({
    slug: input.slug,
    authorName: input.authorName,
    body: input.body,
    status: "approved",
    createdAt: FieldValue.serverTimestamp(),
  });

  return {
    comment: {
      id: docRef.id,
      slug: input.slug,
      authorName: input.authorName,
      body: input.body,
      createdAt: nowIso,
    },
    storageMode: "firestore",
  };
}
