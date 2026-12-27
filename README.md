# AuraPosture

Independent publication dedicated to everyday ergonomics, posture, back well-being, and workstation design — deployed for free on **Vercel (Hobby plan)** via GitHub with Google's native web & AI ecosystem.

## Tech Stack (100% Free Tier)

- **Framework**: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + `@tailwindcss/typography`
- **Hosting**: **Vercel (Hobby)** via automatic GitHub deploys (`https://aurapostura.com`)
- **Hybrid Content**: Local **MDX** articles (`/content/posts`) pre-rendered with SSG/ISR + optional **Cloud Firestore** (Firebase Spark free plan) for newsletter subscribers & anonymized posture check analytics
- **Free AI Tool**: `/posture-check` powered by **Google Gemini** (`@google/genai`) through a server-only Route Handler
- **Google Integrations**:
  - Google Fonts (`Cormorant Garamond` + `Plus Jakarta Sans`) via `next/font/google`
  - Google Analytics 4 & Google Tag Manager via `@next/third-parties/google`
  - Conditional Google AdSense (`AdSlot` disabled until `NEXT_PUBLIC_ADSENSE_ID` is set)
  - Google Search Console (`metadata.verification.google`), `sitemap.xml`, `robots.txt`, dynamic OpenGraph image, and JSON-LD (`WebSite`, `BlogPosting`, `BreadcrumbList`)

## Local Development

```powershell
Copy-Item .env.local.example .env.local
# Add GEMINI_API_KEY in .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deployment on Vercel via GitHub

1. Push to `main` on GitHub (`badrhas17/auraposture`).
2. In **Vercel → Settings → Environment Variables**, configure:
   - `NEXT_PUBLIC_SITE_URL=https://aurapostura.com`
   - `GEMINI_API_KEY` (server-only key from `https://aistudio.google.com/apikey`)
   - *(Optional)* `GEMINI_MODEL=gemini-3.5-flash-lite`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_ADSENSE_ID`
   - *(Optional — Firebase Spark free tier)* `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
3. Every push to `main` triggers an automatic production build and deployment.
