import type { NextConfig } from "next";

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://giscus.app",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://pagead2.googlesyndication.com https://giscus.app",
  "frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://giscus.app",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/diagnostic-posture", destination: "/posture-check", permanent: true },
      { source: "/a-propos", destination: "/about", permanent: true },
      { source: "/mentions-legales", destination: "/legal-notice", permanent: true },
      { source: "/politique-de-confidentialite", destination: "/privacy-policy", permanent: true },
      {
        source: "/blog/regler-poste-travail-ergonomique-bureau",
        destination: "/blog/how-to-set-up-ergonomic-desk-workstation",
        permanent: true,
      },
      {
        source: "/blog/meilleures-positions-dormir-proteger-dos",
        destination: "/blog/best-sleeping-positions-for-spine-alignment",
        permanent: true,
      },
      {
        source: "/blog/choisir-chaise-ergonomique-bureau-assis-debout",
        destination: "/blog/how-to-choose-ergonomic-chair-standing-desk",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy", value: cspDirectives },
        ],
      },
    ];
  },
};

export default nextConfig;
