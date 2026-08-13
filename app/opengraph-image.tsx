import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { business } from "@/data/business";

/**
 * The brand mark, inlined as a data URI. Read from the same public/logo.svg the
 * header and favicon use, so the logo only ever has to be replaced in one file.
 * Safe to read from disk here: this route is force-static and runs at build
 * time, in Node.
 */
const logoDataUri = `data:image/svg+xml;base64,${readFileSync(
  join(process.cwd(), "public", "logo.svg")
).toString("base64")}`;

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
        {/* falcon-in-droplet brand mark (public/logo.svg) */}
        {/* eslint-disable-next-line @next/next/no-img-element -- satori renders
            plain <img>; next/image has no meaning inside an ImageResponse. */}
        <img src={logoDataUri} width={120} height={160} alt="" />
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
