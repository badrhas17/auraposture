import { ImageResponse } from "next/og";

export const alt = "AuraPosture — Everyday Ergonomics, Posture & Back Well-Being";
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
          fontFamily: "Georgia, serif",
          borderBottom: "18px solid #5f6f5c",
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
              backgroundColor: "#5f6f5c",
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
              color: "#2c2e2b",
            }}
          >
            AuraPosture
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 600,
              lineHeight: 1.12,
              color: "#2c2e2b",
              maxWidth: "960px",
            }}
          >
            Everyday ergonomics, posture &amp; back well-being.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#6b6e68",
              maxWidth: "880px",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Practical guides · Desk · Sleep · Fitness · Free Posture Check
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "22px",
            fontWeight: 600,
            color: "#5f6f5c",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          aurapostura.com
        </div>
      </div>
    ),
    { ...size }
  );
}
