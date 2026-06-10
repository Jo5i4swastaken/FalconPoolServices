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
  /** City one-liner (blueprint §3.13 card hooks) */
  blurb: string;
};

export const locations: Location[] = [
  {
    slug: "mcallen",
    city: "McAllen",
    state: "TX",
    coords: { lat: 26.2034, lng: -98.23 },
    blurb:
      "From north McAllen subdivisions to long-established neighborhoods — weekly care that survives August.",
  },
  {
    slug: "edinburg",
    city: "Edinburg",
    state: "TX",
    coords: { lat: 26.3017, lng: -98.1633 },
    blurb:
      "Fast-growing city, brand-new pools — we keep them from learning bad habits.",
  },
  {
    slug: "mission",
    city: "Mission",
    state: "TX",
    coords: { lat: 26.2159, lng: -98.3253 },
    blurb:
      "Sharyland to the citrus groves' edge — pool care under all those mature trees.",
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
