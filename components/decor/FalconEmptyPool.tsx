/**
 * Illustrated falcon staring into an empty pool — 404 page only (blueprint
 * §4.8 #1; the mascot is capped at 3 placements sitewide). Flat geometric
 * shapes in the §4.1 palette; drawn for the Pool Foam section background.
 */
export function FalconEmptyPool({
  className,
}: {
  /** Size override; defaults to h-auto w-64 sm:w-80 */
  className?: string;
}) {
  return (
    <svg
      role="img"
      aria-label="A falcon perched at the edge of an empty pool, staring in"
      viewBox="0 0 280 180"
      className={className ?? "h-auto w-64 sm:w-80"}
    >
      {/* empty pool basin with waterline tile and the last sad puddle */}
      <path
        d="M58 123 L58 150 Q58 164 72 164 L208 164 Q222 164 222 150 L222 123 Z"
        fill="#ffffff"
        stroke="var(--color-falcon-navy)"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />
      <rect x="58" y="123" width="164" height="6" fill="var(--color-splash-aqua)" opacity="0.45" />
      <ellipse cx="140" cy="158" rx="24" ry="4" fill="var(--color-splash-aqua)" opacity="0.8" />
      {/* ladder */}
      <g stroke="var(--color-valley-blue)" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M202 108v40" />
        <path d="M213 108v40" />
        <path d="M202 124h11" />
        <path d="M202 137h11" />
      </g>
      {/* coping */}
      <rect x="16" y="114" width="42" height="9" rx="3" fill="var(--color-sand-white)" stroke="var(--color-falcon-navy)" strokeOpacity="0.14" strokeWidth="1.5" />
      <rect x="222" y="114" width="42" height="9" rx="3" fill="var(--color-sand-white)" stroke="var(--color-falcon-navy)" strokeOpacity="0.14" strokeWidth="1.5" />
      {/* the falcon, perched and unimpressed */}
      <path d="M28 104 L14 121 L23 121 L34 111 Z" fill="var(--color-navy-deep)" />
      <g stroke="var(--color-sunset-orange)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M36 109v6" />
        <path d="M44 109v6" />
      </g>
      <ellipse cx="40" cy="95" rx="13" ry="19" transform="rotate(12 40 95)" fill="var(--color-falcon-navy)" />
      <ellipse cx="46" cy="99" rx="6.5" ry="11" transform="rotate(12 46 99)" fill="var(--color-pool-foam)" />
      <ellipse cx="33" cy="97" rx="6.5" ry="12" transform="rotate(18 33 97)" fill="var(--color-navy-deep)" />
      <circle cx="50" cy="74" r="11" fill="var(--color-falcon-navy)" />
      {/* the sharp eye, fixed on where the water should be */}
      <path d="M45 66 L57 69.5" stroke="var(--color-pool-foam)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="54" cy="73" r="3.6" fill="#ffffff" />
      <circle cx="55.3" cy="74.4" r="1.8" fill="var(--color-navy-deep)" />
      <path d="M60 73q6.5 1.5 7.5 5.5q-3.5 2.5-8.5 0.5Z" fill="var(--color-sunset-orange)" />
    </svg>
  );
}
