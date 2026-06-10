import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";
import { locations } from "@/data/locations";

/**
 * "Where we work" band (blueprint §3.3 #7 / §3.1 S9): three city cards into
 * the Phase 4 location pages. The blueprint's "we likely cover it" coverage
 * claim is TODO-CONFIRM, so the catch-all line just invites the call.
 */
export function WhereWeWork({
  heading = "Where we work",
  exclude,
}: {
  heading?: string;
  /** City-page cross-links (§3.14): omit the current city by slug */
  exclude?: string;
}) {
  const list = exclude
    ? locations.filter((l) => l.slug !== exclude)
    : locations;
  return (
    <div>
      <SectionHeading title={heading} center />
      <div
        className={`mt-10 grid gap-6 ${
          list.length === 2 ? "mx-auto max-w-3xl sm:grid-cols-2" : "sm:grid-cols-3"
        }`}
      >
        {list.map((location) => (
          <article
            key={location.slug}
            className="card-sheen group relative flex flex-col rounded-wave bg-white p-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-valley-deep"
          >
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
              <MapPinIcon className="size-6" />
            </span>
            <h3 className="mt-4 font-display text-display-sm text-falcon-navy">
              <Link
                href={`/locations/${location.slug}/`}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {location.city}, {location.state}
              </Link>
            </h3>
            <p className="mt-2 grow leading-relaxed text-charcoal/80">
              {location.blurb}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 group-hover:text-falcon-navy">
              {cta.learnMore}
              <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover:translate-x-0.5" />
            </span>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-charcoal/80">
        Don&rsquo;t see your town? The Valley&rsquo;s a big place — call{" "}
        <a
          href={business.phone.href}
          className="font-semibold whitespace-nowrap text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
        >
          {business.phone.display}
        </a>{" "}
        and ask.
      </p>
    </div>
  );
}
