/**
 * Falcon Pool Services brand mark — a falcon head inside a water droplet.
 *
 * Served from `public/logo.svg` rather than inlined: the header and the footer
 * both render it on every page, so a single cached request beats shipping the
 * same ~12 KB of path data twice into each HTML document (playbook §9 CWV
 * budget).
 *
 * Decorative by default: in both placements the mark sits next to the wordmark,
 * which already carries the business name for assistive tech. Pass a `label` to
 * make it the accessible name when it stands alone.
 */
export function Logo({
  className,
  label,
}: {
  /** Size override; defaults to header size. The mark is taller than it is
   *  wide (~3:4), so size it by height and let the width follow. */
  className?: string;
  /** Alt text when the mark is used without an adjacent wordmark. */
  label?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG, no
    // optimization to do (next.config.ts sets images.unoptimized).
    <img
      src="/logo.svg"
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={862}
      height={1148}
      loading="eager"
      className={className ?? "h-9 w-auto"}
    />
  );
}
