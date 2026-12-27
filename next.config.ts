import type { NextConfig } from "next";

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
        ],
      },
    ];
  },
};

export default nextConfig;
