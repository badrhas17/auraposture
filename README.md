# AuraPosture

Blog indépendant dédié à l'ergonomie, la posture au quotidien, le bien-être dorsal et l'aménagement de poste de travail — conçu à **100 % sur l'écosystème Google**.

## Stack technique

- **Framework** : Next.js (App Router) + TypeScript + Tailwind CSS + `@tailwindcss/typography`
- **Contenu hybride** : articles en **MDX** (`/content/posts`) compilés côté serveur (SSG/ISR) + **Cloud Firestore** (`firebase-admin`) pour la newsletter et les diagnostics anonymisés
- **Outil IA gratuit** : `/diagnostic-posture` propulsé par **Google Gemini** (`@google/genai`) côté serveur uniquement
- **Intégrations Google** :
  - Google Fonts (`Plus Jakarta Sans` + `Inter`) via `next/font/google`
  - Google Analytics 4 & Google Tag Manager via `@next/third-parties/google`
  - Google AdSense conditionnel (`AdSlot` inactif sans `NEXT_PUBLIC_ADSENSE_ID`)
  - Google Search Console (`metadata.verification.google`), `sitemap.xml`, `robots.txt`, OpenGraph & JSON-LD (`WebSite`, `BlogPosting`, `BreadcrumbList`)
- **Hébergement** : prêt pour **Firebase App Hosting** (`apphosting.yaml`, `firebase.json`) et **Google Cloud Run** (`Dockerfile`, `scripts/deploy-cloudrun.ps1`)

## Démarrage local

```powershell
Copy-Item .env.local.example .env.local
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:3000`.

## Commandes utiles

- `npm run dev` — serveur de développement
- `npm run typecheck` — vérification TypeScript stricte
- `npm run lint` — vérification ESLint
- `npm run build` — build production SSG/SSR
- `npm run start` — lancement du build production

## Déploiement sur Firebase App Hosting (recommandé)

1. Créez un nouveau projet Firebase/GCP isolé (ex. `auraposture-blog`).
2. Copiez `.firebaserc.example` en `.firebaserc` et remplacez l'ID projet si besoin.
3. Déployez les règles Firestore : `firebase deploy --only firestore`.
4. Enregistrez la clé Gemini dans Secret Manager : `firebase apphosting:secrets:set GEMINI_API_KEY`.
5. Créez votre backend App Hosting relié à votre nouveau dépôt Git : `firebase apphosting:backends:create`.

## Déploiement alternatif sur Google Cloud Run

```powershell
# Créez d'abord le secret GEMINI_API_KEY dans Secret Manager, puis :
.\scripts\deploy-cloudrun.ps1 -ProjectId "auraposture-blog" -Region "europe-west1" -SiteUrl "https://votre-domaine.fr"
```
