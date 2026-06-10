/**
 * The 8 launch services per research/site-blueprint.md §2 sitemap.
 * TODO-CONFIRM: final service list against Falcon's real offerings before
 * launch — every entry below is industry-standard but unconfirmed.
 *
 * `blurb` is placeholder copy for Phase 2 scaffolding only; Phase 3 replaces
 * it with the blueprint copy deck (§3.4–3.11).
 */

export type Service = {
  slug: string;
  name: string;
  /** Short card/teaser line (placeholder until Phase 3) */
  blurb: string;
};

export const services: Service[] = [
  {
    slug: "pool-cleaning",
    name: "Weekly Pool Cleaning Plans",
    blurb: "Recurring cleaning plans that keep your pool swim-ready all year.",
  },
  {
    slug: "one-time-pool-cleaning",
    name: "One-Time Pool Cleaning",
    blurb: "A single deep clean — party prep, post-storm, or a fresh start.",
  },
  {
    slug: "green-pool-cleanup",
    name: "Green Pool Cleanup",
    blurb: "From swamp to swim-ready: full green-to-clean recovery.",
  },
  {
    slug: "pool-equipment-repair",
    name: "Pool Equipment Repair",
    blurb: "Pumps, heaters, and automation — diagnosed and repaired.",
  },
  {
    slug: "pool-pump-filter-service",
    name: "Pool Pump & Filter Service",
    blurb: "Filter cleans, sand changes, and pump care for clear water.",
  },
  {
    slug: "leak-detection",
    name: "Pool Leak Detection",
    blurb: "Losing water? We find the leak and fix it.",
  },
  {
    slug: "pool-inspections",
    name: "Pool Inspections",
    blurb: "Pre-purchase and safety inspections you can act on.",
  },
  {
    slug: "commercial-pool-service",
    name: "Commercial Pool Service",
    blurb: "Reliable service for HOAs, apartments, and hotels.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
