import { DiveArc } from "@/components/decor/DiveArc";

/**
 * Standard band heading: H2 + the falcon dive-arc accent (§4.2 "under-H2
 * use"). On navy Sections the heading turns white via the Section variant
 * CSS; the aqua arc reads on both light and navy backgrounds.
 */
export function SectionHeading({
  title,
  sub,
  center = false,
  className,
}: {
  title: string;
  sub?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} ${className ?? ""}`}
    >
      <h2 className="font-display text-display text-falcon-navy">{title}</h2>
      <DiveArc
        className={`mt-3 h-4 w-auto text-splash-aqua ${center ? "mx-auto" : ""}`}
      />
      {sub && (
        <p className="mt-4 text-lg leading-relaxed text-charcoal/80">{sub}</p>
      )}
    </div>
  );
}
