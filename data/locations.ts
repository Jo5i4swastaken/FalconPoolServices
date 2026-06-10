/**
 * Falcon service locations per task_plan.md: McAllen, Edinburg, Mission (TX).
 * UNCONFIRMED whether physical stores or service hubs — treat as "service
 * locations". TODO-CONFIRM: street addresses, hours, per-location details.
 * Never invent street addresses (task_plan.md key question #1).
 *
 * Coordinates are city centers (public knowledge) for the Phase 4 map —
 * NOT business addresses.
 */

export type Location = {
  slug: string;
  city: string;
  state: "TX";
  /** City-center coordinates for the RGV map (Phase 4) — not an address */
  coords: { lat: number; lng: number };
  /** Placeholder teaser; Phase 3/4 replaces with blueprint §3.14 copy */
  blurb: string;
};

export const locations: Location[] = [
  {
    slug: "mcallen",
    city: "McAllen",
    state: "TX",
    coords: { lat: 26.2034, lng: -98.23 },
    blurb: "Pool service in McAllen and surrounding neighborhoods.",
  },
  {
    slug: "edinburg",
    city: "Edinburg",
    state: "TX",
    coords: { lat: 26.3017, lng: -98.1633 },
    blurb: "Pool service in Edinburg and surrounding neighborhoods.",
  },
  {
    slug: "mission",
    city: "Mission",
    state: "TX",
    coords: { lat: 26.2159, lng: -98.3253 },
    blurb: "Pool service in Mission and surrounding neighborhoods.",
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
