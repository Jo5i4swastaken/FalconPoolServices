/**
 * Full page content for the 3 city pages, adapted from the blueprint copy
 * deck (research/site-blueprint.md §3.14). One entry per slug in
 * data/locations.ts; app/locations/[city]/page.tsx renders the §3.14 anatomy
 * from this file.
 *
 * COPY CONVENTIONS (Phase 3, extended for city pages in Phase 4 — read
 * before adding/editing entries):
 * 1. The string "TODO-CONFIRM" must NEVER appear in a rendered field. The
 *    blueprint drafts carry inline TODO-CONFIRM markers — those facts are
 *    OMITTED here, each noted with a `// TODO-CONFIRM` code comment so they
 *    can be added back once the CTO confirms them.
 * 2. Confirmed facts ONLY: business name, phone 956-677-5087, service
 *    locations in McAllen/Edinburg/Mission, and the RGV service area
 *    (`serviceAreaCities` in data/business.ts). Omitted-until-confirmed:
 *    street addresses, ZIP codes, hours, prices, base-location claims
 *    ("we're based here"), photo reports, and any offering not on the live
 *    /services/ pages (rental/landlord programs, snowbird/absentee programs,
 *    second-weekly-skim add-ons, scale-watch plan scope).
 * 3. Descriptive local color (palm debris, hard water, citrus-country shade,
 *    new-construction growth) is encouraged; specific neighborhood/
 *    subdivision COVERAGE promises ("we service X neighborhood") are not.
 * 4. Glide/Soar/Apex may be referenced BY NAME (they ship quote-only on
 *    /services/pool-cleaning/); committing to plan scope beyond that page's
 *    live comparison is not allowed.
 * 5. `nearbyCities` must come from `serviceAreaCities` in data/business.ts —
 *    no ZIPs, no unlisted towns (Alton, San Carlos, Granjeno, Faysville are
 *    NOT on the confirmed list).
 * 6. Titles/metas use the blueprint §3.14 exact strings minus any unconfirmed
 *    claims; `title` is WITHOUT the brand suffix (lib/seo.ts appends it).
 */

export type CityFaq = { q: string; a: string };

export type LocationContent = {
  /** Must match a slug in data/locations.ts */
  slug: string;
  /** pageMetadata title WITHOUT the brand suffix */
  title: string;
  metaDescription: string;
  /** Original city-H1 formula (playbook §3): "Your {City} Pool Service Experts" */
  h1: string;
  /** Localized intro paragraphs — primary keyword in the first 100 words */
  intro: string[];
  /** 4–6 curated slugs from data/services.ts for the "Pool services in {City}" cards */
  serviceSlugs: string[];
  /** Neighboring towns for "Areas we serve near {City}" + JSON-LD areaServed.
   *  Drawn ONLY from serviceAreaCities (data/business.ts); excludes this city. */
  nearbyCities: string[];
  /** 3 city-specific questions; Phase 5 feeds FAQPage schema from it */
  faqs: CityFaq[];
};

export const locationContent: LocationContent[] = [
  // ---- 3.14a /locations/mcallen/ ----
  {
    slug: "mcallen",
    title: "Pool Cleaning & Repair in McAllen, TX",
    // Blueprint meta minus the unconfirmed "for a free quote" clause.
    metaDescription:
      "Professional pool cleaning, maintenance, and repair in McAllen, TX and nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087.",
    h1: "Your McAllen Pool Service Experts",
    intro: [
      "McAllen backyards work hard. The palms that make the City of Palms beautiful also drop fronds and seed pods straight into your skimmer, and the same sun that gives us swim weather in February pushes pool water past 90 degrees by July — prime algae territory. Pool service in McAllen has to keep up with all of it, and that's exactly what Falcon Pool Services does, from newer subdivisions on the north side to established neighborhoods closer to the heart of town.",
      // TODO-CONFIRM service protocol specifics — the blueprint's "we brush
      // tile lines and check cells" clause is softened to match the live
      // /services/pool-pump-filter-service/ scope (descale & inspect).
      "Two McAllen realities shape how we work here. First, hard water: the mineral content in our supply leaves white calcium scale along tile lines and inside salt cells faster than most national maintenance schedules assume, so we watch tile and equipment on a Valley schedule, not a textbook one. Second, the season that never ends: when much of Texas closes pools in October, McAllen keeps swimming — which means October chemistry matters as much as June's.",
      // TODO-CONFIRM base/address — the blueprint's "We're based here, not
      // dispatched here" claim is omitted (location type unconfirmed).
      "One local number reaches the team that actually services your pool: 956-677-5087.",
    ],
    // Year-round season + hard-water scale + event culture drive the picks.
    serviceSlugs: [
      "pool-cleaning",
      "pool-pump-filter-service",
      "green-pool-cleanup",
      "one-time-pool-cleaning",
      "pool-equipment-repair",
    ],
    // TODO-CONFIRM ZIPs — the blueprint's city + ZIP format is omitted; towns
    // below are on the confirmed serviceAreaCities list. The blueprint's
    // "Tres Lagos area" neighborhood suggestion is omitted (no subdivision
    // coverage promises).
    nearbyCities: ["Pharr", "San Juan", "Alamo", "Edinburg", "Mission"],
    faqs: [
      {
        q: "Do you offer weekly pool cleaning in McAllen?",
        a: "Yes — our Glide, Soar, and Apex weekly plans run year-round in McAllen, because the Valley's swim season never really closes. Compare the plans on our weekly pool cleaning page, or call 956-677-5087 and we'll match one to your pool.",
      },
      {
        q: "Does McAllen's hard water really affect my pool?",
        // TODO-CONFIRM "scale watch" plan scope — the blueprint's "weekly
        // visits include a scale watch" commitment is replaced with a
        // call-and-ask close.
        a: "Yes. High mineral content causes calcium scale on tile lines and inside equipment like salt cells. It's cosmetic at first and expensive later. Ask how we handle hard-water buildup for your pool when you call 956-677-5087.",
      },
      {
        q: "Which McAllen neighborhoods do you cover?",
        // TODO-CONFIRM coverage list — no neighborhood-level promises; the
        // surrounding towns named are on the confirmed serviceAreaCities list.
        a: "All of McAllen, plus surrounding Rio Grande Valley communities like Pharr, San Juan, and Alamo. If you're nearby, call 956-677-5087 — the answer is probably yes.",
      },
    ],
  },

  // ---- 3.14b /locations/edinburg/ ----
  {
    slug: "edinburg",
    title: "Pool Cleaning & Repair in Edinburg, TX",
    // Blueprint meta minus the unconfirmed "for a free quote" clause.
    metaDescription:
      "Professional pool cleaning, maintenance, and repair in Edinburg, TX and nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087.",
    h1: "Your Edinburg Pool Service Experts",
    intro: [
      // TODO-CONFIRM specific areas served — the blueprint's "across the
      // north and east sides" is generalized to growth color with no
      // directional coverage implication.
      "Edinburg is one of the fastest-growing cities in the Valley, and you can read that growth in its backyards: new developments going up year after year, many with pools that are only a season or two old. New pools come with new-pool problems — plaster that's still curing and drinking up chemicals, builder-default equipment settings that were never tuned for South Texas runtime, and owners who were handed a net and a “good luck” at closing. Pool service in Edinburg starts with knowing those problems on sight.",
      // TODO-CONFIRM rental/landlord offering — the blueprint's "UTRGV-area
      // landlords and hosts" clause is omitted (not on the live /services/
      // pages).
      "Falcon Pool Services gives Edinburg pools a routine built for Hidalgo County conditions: weekly chemistry that accounts for our hard water, pump runtime matched to a swim season that stretches from spring break past Thanksgiving, and honest guidance for first-time pool owners.",
      // TODO-CONFIRM base/address — the blueprint's "Based in the Valley"
      // closing claim is omitted (location type unconfirmed).
      "Whether your pool is brand-new or has watched twenty Edinburg summers, the routine that keeps it clear is one phone call away: 956-677-5087.",
    ],
    // New-construction growth angle: plans for new owners, inspections for the
    // active housing market, repair for builder-default equipment, commercial
    // for the apartment growth that comes with a fast-growing university city.
    serviceSlugs: [
      "pool-cleaning",
      "pool-inspections",
      "pool-equipment-repair",
      "green-pool-cleanup",
      "commercial-pool-service",
    ],
    // TODO-CONFIRM ZIPs — omitted. The blueprint's "Faysville-area county
    // pockets" and "San Carlos" suggestions are omitted (not on the confirmed
    // serviceAreaCities list).
    nearbyCities: ["McAllen", "Pharr", "San Juan", "Alamo"],
    faqs: [
      {
        q: "I just bought a new-construction home with a pool in Edinburg — what do I actually need?",
        // TODO-CONFIRM "Soar covers it" plan-scope commitment and the
        // first-visit equipment walkthrough — both replaced with a
        // call-and-ask close.
        a: "For the first year: patient chemistry while the plaster cures, correct pump runtime for South Texas heat, and someone watching the details weekly. That's exactly what our weekly plans are built for — call 956-677-5087, tell us how new the pool is, and ask what we'd set up for it.",
      },
      {
        q: "Do you service pools at rental properties near UTRGV?",
        // TODO-CONFIRM landlord/rental offering + photo-report documentation —
        // the blueprint's "yes, with documented visits" draft is replaced with
        // an honest non-committal answer. City-wide Edinburg coverage is
        // confirmed; the rental program is not.
        a: "We serve all of Edinburg, the UTRGV area included. If you own or manage a rental and need service you can verify from a distance, call 956-677-5087 and ask — tell us what you'd need, and we'll tell you straight whether we can cover it.",
      },
      {
        q: "Do Edinburg pools need service in winter?",
        // TODO-CONFIRM winter pricing — the blueprint's "$X winter month"
        // clause is dropped; the cost comparison stays qualitative (it
        // matches the live /services/pool-cleaning/ year-round FAQ).
        a: "Yes — lighter, but real. Valley winters are mild enough that algae never fully clocks out, and keeping the water balanced through winter costs less than a spring green-pool recovery.",
      },
    ],
  },

  // ---- 3.14c /locations/mission/ ----
  {
    slug: "mission",
    title: "Pool Cleaning & Repair in Mission, TX",
    // Blueprint meta minus the unconfirmed "for a free quote" clause.
    metaDescription:
      "Professional pool cleaning, maintenance, and repair in Mission, TX and nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087.",
    h1: "Your Mission Pool Service Experts",
    intro: [
      // "Sharyland side" stays as descriptive local color (it already ships in
      // the Phase 2 blurb) — phrased as scenery, not a coverage promise.
      "Mission pools live under more shade than most of the Valley — and pay for it in debris. This is citrus country, home of the grapefruit that made the town famous, and between mature trees in established neighborhoods on the Sharyland side and the brush that blows in off the river corridor on a windy day, a Mission skimmer basket fills faster than its McAllen cousin. Pool service in Mission is a running fight against organic load: left alone, that debris eats your chlorine and feeds algae; handled weekly, it's a non-issue.",
      // TODO-CONFIRM photo reports + snowbird/seasonal-resident offering — the
      // blueprint's "Winter Texans get photo reports after every visit"
      // sentence is omitted entirely (photo reports held back sitewide in
      // Phase 3; seasonal program not on the live /services/ pages).
      "Falcon Pool Services builds Mission visits around exactly that: thorough skimming and basket duty every time, brushing where leaf tannins stain steps and benches, and chemistry adjusted for debris load — not just temperature.",
      // Palmview is on the confirmed serviceAreaCities list; the blueprint's
      // "the crew that knows your street" is dropped as an overclaim.
      "From the Sharyland side of town to neighboring Palmview, one local number reaches the crew that services your pool: 956-677-5087.",
    ],
    // Heavy-shade/debris angle: weekly skimming, debris-fed algae recovery,
    // debris-loaded filters, plus leak detection for the city's older
    // established pools and one-time cleans for catch-up after windy weeks.
    serviceSlugs: [
      "pool-cleaning",
      "green-pool-cleanup",
      "pool-pump-filter-service",
      "leak-detection",
      "one-time-pool-cleaning",
    ],
    // TODO-CONFIRM ZIPs — omitted. The blueprint's "Alton" and
    // "Granjeno/river-corridor pockets" suggestions are omitted (not on the
    // confirmed serviceAreaCities list); "Sharyland area" is a neighborhood,
    // not a listed city.
    nearbyCities: ["Palmview", "La Joya", "McAllen", "Pharr"],
    faqs: [
      {
        q: "My Mission pool gets a lot of leaves — do I need extra visits?",
        // TODO-CONFIRM second-weekly-skim add-on — the blueprint's "add a
        // second weekly skim in fall" offering is replaced with a
        // call-and-ask close.
        a: "Usually weekly is enough when every visit includes real skimming and basket duty — which ours do. If your pool sits under heavy shade and fall hits it hard, call 956-677-5087 and ask what we'd recommend for your debris load.",
      },
      {
        q: "Can you watch our pool while we're away for the season?",
        // TODO-CONFIRM seasonal/absentee offering + photo reports — the
        // blueprint's "yes; our photo reports were practically made for
        // snowbird owners" draft is replaced with an honest non-committal
        // answer.
        a: "Mission sees plenty of Winter Texans, so we hear this one a lot. What we can set up depends on your pool and how long you're gone — call 956-677-5087, tell us your dates, and ask what we can do for a house that's empty for the season.",
      },
      {
        q: "Do you cover Palmview and La Joya too?",
        // Reworded from the blueprint's "Palmview and Alton" — Alton is not on
        // the confirmed serviceAreaCities list; Palmview and La Joya are.
        a: "Yes — our Rio Grande Valley coverage runs west of Mission through Palmview and La Joya. Call 956-677-5087 and we'll confirm your address is on a route.",
      },
    ],
  },
];

export function getLocationContent(slug: string): LocationContent | undefined {
  return locationContent.find((l) => l.slug === slug);
}
