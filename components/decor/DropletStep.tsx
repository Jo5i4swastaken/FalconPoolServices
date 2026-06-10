/**
 * Numbered water-droplet step badge (blueprint §4.2) for the 3-step
 * "what happens next" module — droplet fill in Valley Blue with the step
 * number centered in the droplet's round body.
 */
export function DropletStep({
  number,
  className,
}: {
  number: number;
  /** Size override; defaults to size-14 */
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 ${className ?? "size-14"}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="absolute inset-0 size-full text-valley-blue"
        fill="currentColor"
      >
        <path d="M12 1.5c3.9 4.7 6.75 8.2 6.75 11.75a6.75 6.75 0 0 1-13.5 0C5.25 9.7 8.1 6.2 12 1.5Z" />
        {/* wet highlight */}
        <circle cx="8.6" cy="12.2" r="1.4" fill="var(--color-pool-foam)" opacity="0.55" />
      </svg>
      {/* centered on the droplet's round body, which sits below viewBox center */}
      <span className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 font-display text-lg font-extrabold text-white">
        {number}
      </span>
    </span>
  );
}
