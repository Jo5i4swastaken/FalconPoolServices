import Link from "next/link";
import { services, getService, type Service } from "@/data/services";
import { cta } from "@/data/business";
import {
  ArrowRightIcon,
  BuildingIcon,
  ClipboardCheckIcon,
  DropletIcon,
  GaugeIcon,
  RecoverIcon,
  SearchWaterIcon,
  SkimmerIcon,
  SparkleIcon,
  WrenchIcon,
} from "@/components/ui/icons";

/** One icon per service (§4.6) — Valley Blue stroke from card context. */
const serviceIcons: Record<string, (props: { className?: string }) => React.JSX.Element> = {
  "pool-cleaning": SkimmerIcon,
  "one-time-pool-cleaning": SparkleIcon,
  "green-pool-cleanup": RecoverIcon,
  "pool-equipment-repair": WrenchIcon,
  "pool-pump-filter-service": GaugeIcon,
  "leak-detection": SearchWaterIcon,
  "pool-inspections": ClipboardCheckIcon,
  "commercial-pool-service": BuildingIcon,
};

export function ServiceIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = serviceIcons[slug] ?? DropletIcon;
  return <Icon className={className} />;
}

/**
 * Service card with the §4.4(2) wet-sheen hover. The whole card is the
 * link (stretched-link via after:inset-0); the "Learn More" tail is the
 * locked card-level CTA label, rendered as a span to avoid nested links.
 */
export function ServiceCard({
  service,
  line,
}: {
  service: Service;
  /** Card one-liner override (homepage S3 uses its own lines) */
  line?: string;
}) {
  return (
    <article className="card-sheen group relative flex flex-col rounded-wave bg-white p-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-valley-deep">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
        <ServiceIcon slug={service.slug} className="size-6" />
      </span>
      <h3 className="mt-4 font-display text-display-sm text-falcon-navy">
        <Link
          href={`/services/${service.slug}/`}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 grow leading-relaxed text-charcoal/80">
        {line ?? service.blurb}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 group-hover:text-falcon-navy">
        {cta.learnMore}
        <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}

/**
 * Card grid. `slugs` picks + orders the cards (defaults to all 8);
 * `lines` overrides card one-liners per slug.
 */
export function ServiceGrid({
  slugs,
  lines,
}: {
  slugs?: string[];
  lines?: Record<string, string>;
}) {
  const list = slugs
    ? slugs.flatMap((slug) => getService(slug) ?? [])
    : services;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((service) => (
        <ServiceCard
          key={service.slug}
          service={service}
          line={lines?.[service.slug]}
        />
      ))}
    </div>
  );
}
