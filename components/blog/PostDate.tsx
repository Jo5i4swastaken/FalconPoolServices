/**
 * Deterministic human-readable post dates ("June 10, 2026"). Fixed en-US
 * locale + UTC so the static export renders identically on any build
 * machine; the ISO string lands on <time dateTime> for crawlers.
 */
export function formatPostDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function PostDate({
  iso,
  className,
}: {
  iso: string;
  className?: string;
}) {
  return (
    <time dateTime={iso} className={className}>
      {formatPostDate(iso)}
    </time>
  );
}
