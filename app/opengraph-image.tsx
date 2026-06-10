import { ImageResponse } from "next/og";
import { business } from "@/data/business";

/**
 * Sitewide default OG/Twitter image (playbook §9: "Open Graph + Twitter Card
 * tags on all templates" — the summary_large_image card requires an image).
 * A typographic brand card built from data/business.ts facts only; replace
 * with a real photo asset once one is confirmed (TODO-CONFIRM photo library).
 * Rendered at build time, so it works with `output: "export"`.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = `${business.name} — pool cleaning and service in ${business.serviceAreaLabel}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 28,
          backgroundColor: "#13405e",
          backgroundImage:
            "linear-gradient(160deg, #13405e 55%, #156a96 85%, #1b7fb4 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          textAlign: "center",
          padding: 80,
        }}
      >
        {/* droplet mark (same geometry as app/icon.svg / DropletIcon) */}
        <svg width="96" height="96" viewBox="0 0 32 32">
          <path
            d="M16 6c4.66 5.6 8 9.86 8 14a8 8 0 0 1-16 0c0-4.14 3.34-8.4 8-14Z"
            fill="none"
            stroke="#4fc9e8"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800 }}>
          {business.name}
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#4fc9e8" }}>
          Pool cleaning &amp; service across {business.serviceAreaLabel}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            padding: "16px 40px",
            borderRadius: 999,
            backgroundColor: "#f4793b",
            color: "#13405e",
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          Call {business.phone.display}
        </div>
      </div>
    ),
    size
  );
}
