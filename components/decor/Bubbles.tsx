/**
 * Decorative bubble cluster for section corners / empty space — five
 * low-opacity splash-aqua and valley-blue circles with an ultra-slow CSS bob
 * (the global prefers-reduced-motion kill switch stops it).
 *
 * Absolutely positioned: the parent needs `relative` (and usually
 * `overflow-hidden`). Corner placements keep it out of text; it is
 * aria-hidden and click-through by design.
 */

type Placement = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const placementClasses: Record<Placement, string> = {
  "top-left": "left-0 top-4",
  "top-right": "right-0 top-4",
  "bottom-left": "bottom-4 left-0",
  "bottom-right": "bottom-4 right-0",
};

export function Bubbles({
  placement = "top-right",
  className,
}: {
  placement?: Placement;
  /** Size/color overrides; defaults to size-24 sm:size-32 */
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={`pointer-events-none absolute ${placementClasses[placement]} ${
        className ?? "size-24 sm:size-32"
      }`}
    >
      <g className="animate-bubble-float">
        <circle cx="30" cy="60" r="16" fill="var(--color-splash-aqua)" opacity="0.16" />
        <circle cx="72" cy="64" r="7" fill="var(--color-splash-aqua)" opacity="0.22" />
        <circle cx="80" cy="28" r="4" fill="var(--color-splash-aqua)" opacity="0.26" />
      </g>
      {/* second group offset mid-cycle so the drift reads organic, not synced */}
      <g className="animate-bubble-float" style={{ animationDelay: "-4.5s" }}>
        <circle cx="58" cy="38" r="10" fill="var(--color-valley-blue)" opacity="0.12" />
        <circle cx="46" cy="82" r="5" fill="var(--color-valley-blue)" opacity="0.14" />
      </g>
    </svg>
  );
}
