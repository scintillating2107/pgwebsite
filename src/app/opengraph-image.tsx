import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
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
          justifyContent: "center",
          padding: "64px",
          background: "linear-gradient(135deg, #234b3b 0%, #2d5e4a 55%, #1a3329 100%)",
          color: "#fff",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            SG
          </div>
          <span style={{ fontSize: 28, fontWeight: 600 }}>{siteConfig.name}</span>
        </div>
        <p style={{ fontSize: 42, lineHeight: 1.2, maxWidth: 900, margin: 0 }}>
          Girls PG in Aliganj, Lucknow
        </p>
        <p
          style={{
            fontSize: 22,
            marginTop: 24,
            opacity: 0.9,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Four branches · CCTV · Biometric gate · Enquire on WhatsApp
        </p>
      </div>
    ),
    { ...size }
  );
}