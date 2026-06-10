import type { SectionVariant } from "@/components/ui/Section";

/**
 * Wave divider (blueprint §4.3) placed between two Sections to join their
 * background bands — pass the upper Section's variant as `from` and the lower
 * one's as `to`; alternate `crest` left/right down a page.
 *
 * Gentle 2-curve wave, not a theme-park scallop. Fixed heights (no CLS):
 * 32px mobile / 56px desktop, or 48px / 80px with `hero` for hero bottom
 * edges — both inside the §4.3 ceilings (≤48px mobile, ≤80px desktop).
 */

const variantFill: Record<SectionVariant, string> = {
  white: "#ffffff",
  foam: "var(--color-pool-foam)",
  sand: "var(--color-sand-white)",
  navy: "var(--color-falcon-navy)",
};

// Top edge crests (rises highest) on the left; `crest="right"` mirrors it.
const WAVE_PATH =
  "M0 44C240 14 480 10 720 34C960 58 1200 62 1440 36L1440 80L0 80Z";
const HERO_WAVE_PATH =
  "M0 58C260 12 540 4 800 30C1040 54 1240 68 1440 38L1440 80L0 80Z";

export function WaveDivider({
  crest = "left",
  from,
  to,
  hero = false,
  className,
}: {
  crest?: "left" | "right";
  /** Background variant of the section above */
  from: SectionVariant;
  /** Background variant of the section below */
  to: SectionVariant;
  /** Deeper wave for hero bottom edges */
  hero?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none ${hero ? "h-12 sm:h-20" : "h-8 sm:h-14"} ${className ?? ""}`}
      style={{ backgroundColor: variantFill[from] }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={`block size-full ${crest === "right" ? "-scale-x-100" : ""}`}
      >
        <path d={hero ? HERO_WAVE_PATH : WAVE_PATH} fill={variantFill[to]} />
      </svg>
    </div>
  );
}
