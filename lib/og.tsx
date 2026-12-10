import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** The shared social image: wordmark, the page's eyebrow and title, and the bird-colour shape. */
export function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FFFFFF",
          color: "#0F1530",
          position: "relative",
        }}
      >
        <svg
          width="560"
          height="560"
          viewBox="0 0 760 760"
          style={{ position: "absolute", right: -90, top: 60 }}
        >
          <defs>
            <linearGradient id="og-wing" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#2456A6" />
              <stop offset="1" stopColor="#6A4C9C" />
            </linearGradient>
            <linearGradient id="og-neck" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#E86A7A" />
              <stop offset="1" stopColor="#F6C26B" />
            </linearGradient>
          </defs>
          <path d="M 80 640 C 200 380 420 160 740 60 C 660 300 480 520 200 720 Z" fill="url(#og-wing)" />
          <path d="M 340 720 C 430 560 560 450 740 400 C 710 540 600 660 430 750 Z" fill="url(#og-neck)" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#1E2A78", letterSpacing: -1 }}>{site.name}</div>
          <div style={{ fontSize: 18, letterSpacing: 3, color: "#4A5070", textTransform: "uppercase" }}>
            {site.tagline}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 780 }}>
          <div
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#2456A6",
              marginBottom: 20,
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.5 }}>{title}</div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#3D4466" }}>
          {site.domain} · {site.location.city}, {site.location.country} · CAC {site.registration.cac}
        </div>
      </div>
    ),
    ogSize,
  );
}
