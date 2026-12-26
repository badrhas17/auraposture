import { ImageResponse } from "next/og";

export const alt = "AuraPosture — Ergonomie, posture au quotidien et bien-être dorsal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#faf9f6",
          padding: "72px",
          fontFamily: "system-ui, sans-serif",
          borderBottom: "18px solid #4a664d",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              backgroundColor: "#4a664d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#1f2421",
            }}
          >
            AuraPosture
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#1f2421",
              maxWidth: "960px",
            }}
          >
            Ergonomie, posture au quotidien et bien-être dorsal.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#5c6760",
              maxWidth: "880px",
            }}
          >
            Guides pratiques · Bureau · Sommeil · Sport · Diagnostic Posture gratuit
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "22px",
            fontWeight: 600,
            color: "#4a664d",
          }}
        >
          auraposture.fr
        </div>
      </div>
    ),
    { ...size }
  );
}
