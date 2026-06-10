/**
 * Falcon dive-arc accent (blueprint §4.2): steep swoop ending in a small
 * splash, for under-H2 use and step connectors — the everyday line motif
 * (the illustrated mascot itself is capped at 3 placements sitewide).
 * Single color via currentColor, matching the §4.6 rounded-line icon style.
 */
export function DiveArc({
  className,
}: {
  /** Size/color overrides; defaults to h-4 w-auto text-splash-aqua */
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 96 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "h-4 w-auto text-splash-aqua"}
    >
      {/* the dive: shallow entry steepening into the water */}
      <path d="M2 4C28 5.5 48 11 63.5 22.5" />
      {/* the splash: two flicks and a thrown droplet */}
      <path d="M70.5 22.5c1.8-3 4.4-4.8 7.5-5.5" />
      <path d="M74 26c3-1 6.4-1.2 9.5-.5" />
      <circle cx="85" cy="13.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
