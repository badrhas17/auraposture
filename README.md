# AuraPosture

Blog indépendant dédié à l'ergonomie, la posture au quotidien, le bien-être dorsal et l'aménagement de poste de travail — pensé pour un **déploiement 100 % gratuit sur Vercel via GitHub** (sans carte bancaire ni facturation Cloud), avec les services gratuits de l'écosystème Google.

## Stack technique (100 % gratuite)

- **Framework** : Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + `@tailwindcss/typography`
- **Hébergement** : **Vercel (plan Hobby gratuit)** via intégration GitHub automatique
- **Contenu** : articles en **MDX** (`/content/posts`) compilés en SSG/ISR (zéro base de données requise pour le blog) + support optionnel **Cloud Firestore** (plan Firebase Spark gratuit) pour la newsletter et les diagnostics anonymisés
- **Outil IA gratuit** : `/diagnostic-posture` propulsé par **Google Gemini** (`@google/genai`, clé gratuite Google AI Studio) via Route Handler serveur sécurisé
- **Intégrations Google natives** :
  - Google Fonts (`Cormorant Garamond` + `Plus Jakarta Sans`) via `next/font/google`
  - Google Analytics 4 & Google Tag Manager via `@next/third-parties/google`
  - Google AdSense conditionnel (`AdSlot` inactif sans `NEXT_PUBLIC_ADSENSE_ID`)
  - Google Search Console (`metadata.verification.google`), `sitemap.xml`, `robots.txt`, OpenGraph & JSON-LD (`WebSite`, `BlogPosting`, `BreadcrumbList`)

## Démarrage local

```powershell
Copy-Item .env.local.example .env.local
# Renseignez GEMINI_API_KEY dans .env.local
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:3000`.

## Déploiement 100 % gratuit sur Vercel via GitHub

1. **Créez un nouveau dépôt vide sur GitHub** (ex. `auraposture`, public ou privé) sur https://github.com/new.
2. **Poussez le projet vers GitHub** :
   ```powershell
   git remote add origin https://github.com/<votre-compte>/auraposture.git
   git push -u origin main
   ```
3. **Importez le dépôt dans Vercel (plan Hobby gratuit)** :
   - Rendez-vous sur https://vercel.com/new et cliquez sur **Import** à côté de votre dépôt `auraposture`.
   - Framework détecté automatiquement : **Next.js** (aucune commande à modifier).
   - Dans **Environment Variables**, ajoutez :
     - `NEXT_PUBLIC_SITE_URL=https://auraposture.com`
     - `GEMINI_API_KEY` : votre clé API gratuite Google AI Studio (`https://aistudio.google.com/apikey`)
     - *(Optionnels)* `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_ADSENSE_ID`
     - *(Optionnel — Firebase Spark gratuit sans CB)* `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
4. Cliquez sur **Deploy** : chaque `git push` sur `main` redéploiera automatiquement le site en production.
