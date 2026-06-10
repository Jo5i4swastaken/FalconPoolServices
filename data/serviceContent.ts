/**
 * Full page content for the 8 service pages, adapted from the blueprint copy
 * deck (research/site-blueprint.md §3.3–3.11). One entry per slug in
 * data/services.ts; app/services/[service]/page.tsx renders the §3.3 anatomy
 * from this file.
 *
 * COPY CONVENTIONS (Phase 3 — read before adding/editing entries):
 * 1. The string "TODO-CONFIRM" must NEVER appear in a rendered field. The
 *    blueprint drafts carry inline TODO-CONFIRM markers — those facts are
 *    OMITTED here, each noted with a `// TODO-CONFIRM` code comment so they
 *    can be added back once the CTO confirms them.
 * 2. Omitted-until-confirmed (blueprint §5 + "open items"): prices and price
 *    ranges, diagnostic/flat fees, numeric timelines and lead times, photo
 *    service reports, the no-contract pledge, equipment brand names,
 *    certifications/licensing, "free" anything beyond the locked CTA label.
 * 3. Educational/industry answers (bucket test, PSI rule-of-thumb, algae
 *    causes) and soft operational language ("we'll tell you straight") are
 *    fine. Hard commitments with numbers are not.
 * 4. Titles/metas use the blueprint §3.4–3.11 exact strings minus any
 *    unconfirmed claims; `title` is WITHOUT the brand suffix (lib/seo.ts
 *    appends it).
 */

export type FaqItem = { q: string; a: string };

export type ExtraSection = {
  heading: string;
  body?: string;
  bullets?: string[];
  subsections?: { heading: string; body: string }[];
};

export type ServiceContent = {
  slug: string;
  /** pageMetadata title WITHOUT the brand suffix */
  title: string;
  metaDescription: string;
  h1: string;
  /** Intro paragraphs — primary keyword in the first 100 words (§3.3) */
  intro: string[];
  /** "What's included" — ignored when showPlanComparison is true */
  included?: { intro?: string; items: string[]; note?: string };
  /** Per-service angle block(s) — event framing, RGV angle, audiences, etc. */
  extraSections?: ExtraSection[];
  /** "Why choose Falcon Pool Services" paragraphs (§3.3 #4) */
  whyFalcon: string[];
  /** 3–4 questions, rendered visibly; Phase 5 feeds FAQPage schema from it */
  faqs: FaqItem[];
  /** Exactly 3 sibling slugs for the Related-services cards (§3.3 #6) */
  related: [string, string, string];
  /** pool-cleaning only: render the Glide/Soar/Apex comparison (§3.4) */
  showPlanComparison?: boolean;
  /** commercial page only: CTA label switches to cta.quoteCommercial */
  commercial?: boolean;
};

export const serviceContent: ServiceContent[] = [
  // ---- 3.4 Weekly Pool Cleaning Plans (reference entry — match its style) ----
  {
    slug: "pool-cleaning",
    title: "Weekly Pool Cleaning in the Rio Grande Valley, TX",
    // Blueprint meta minus the unconfirmed "honest pricing and no contracts"
    metaDescription:
      "Weekly pool cleaning plans that keep your pool swim-ready all year. Serving McAllen, Edinburg, Mission, and the Rio Grande Valley. Call 956-677-5087.",
    h1: "Weekly Pool Cleaning Plans",
    intro: [
      // TODO-CONFIRM "same technician, same day each week" scheduling model —
      // omitted from the blueprint draft until confirmed.
      "In the Rio Grande Valley, a pool doesn't get an off-season. Triple-digit heat feeds algae, hard water leaves scale on your tile, and a windy week fills your skimmer with palm debris. Our weekly pool cleaning plans keep all of it handled, every week of the year. Pick the plan that fits how hands-off you want to be, and we'll keep your pool swim-ready in McAllen, Edinburg, Mission, and across the Valley.",
    ],
    showPlanComparison: true,
    whyFalcon: [
      // TODO-CONFIRM photo reports — the blueprint's "photo report after
      // every visit" claim is omitted until capability is confirmed.
      "Every plan is backed by The Falcon Clear-Water Guarantee: if your water isn't clear and swim-ready, we make it right. And we're local — a “my tech didn't show” call reaches a Valley phone, not a national queue: 956-677-5087.",
    ],
    faqs: [
      {
        q: "How much does weekly pool service cost in the RGV?",
        // TODO-CONFIRM rate card — quote-only fallback per blueprint S5 note;
        // the "we publish our plan pricing" differentiator returns with it.
        a: "It depends on your pool's size, its condition, and the plan you pick. Call 956-677-5087 and we'll quote it straight — no obligation, no pressure.",
      },
      {
        q: "What's actually done on a weekly visit?",
        a: "Depends on the plan. Glide covers water testing and chemical balancing. Soar adds the full physical clean — skim, brush, vacuum, baskets, and an equipment check. Apex adds chemicals, scheduled filter cleans, and storm-season checkups. The comparison above has the full list.",
      },
      {
        q: "Do you really service pools year-round here?",
        a: "Yes — the Valley swims 8 to 10+ months a year, and an untreated pool in our mild winter still grows algae. Year-round care costs less than a spring green-pool rescue.",
      },
      {
        q: "What if it rains on my service day?",
        // TODO-CONFIRM rain policy — educational answer only, no policy claim.
        a: "Rain changes your water chemistry — runoff and dilution throw off sanitizer levels — so a visit around rain matters more, not less. Ask us how we schedule around Valley storms when you call.",
      },
    ],
    related: [
      "one-time-pool-cleaning",
      "green-pool-cleanup",
      "pool-pump-filter-service",
    ],
  },

  // ---- 3.5 One-Time Pool Cleaning ----
  {
    slug: "one-time-pool-cleaning",
    title: "One-Time Pool Cleaning in the Rio Grande Valley, TX",
    metaDescription:
      "Single-visit pool cleaning for parties, listings, and catch-up care in McAllen, Edinburg & Mission. Call 956-677-5087.",
    h1: "One-Time Pool Cleaning",
    intro: [
      "Quinceañera on Saturday? Family in town for the holidays? Putting the house on the market? A one-time pool cleaning gets your pool guest-ready in a single visit — no plan required. We bring the full weekly-service treatment to your pool once: skim, brush, vacuum, baskets, water test, and chemical balance, plus an honest read on anything that needs attention before your event. Serving McAllen, Edinburg, Mission, and the rest of the Valley.",
    ],
    included: {
      items: [
        "Surface skim & debris removal",
        "Brush walls, steps, and tile line",
        "Full floor vacuum",
        "Empty skimmer & pump baskets",
        "Water test & chemical balance",
        "Filter pressure check",
        "Quick equipment once-over",
        // TODO-CONFIRM photo report — the blueprint's "photo report" bullet
        // is omitted until capability is confirmed.
      ],
    },
    extraSections: [
      {
        heading: "Pool party in 72 hours? Call now.",
        // TODO-CONFIRM scheduling promise — no turnaround commitment rendered.
        body: "Birthday, quinceañera, graduation, carne asada — if people are about to see your pool, tell us the date when you call 956-677-5087 and we'll work backward from it. For badly neglected water, we may recommend a green pool cleanup instead; we'll tell you straight which one you need.",
      },
    ],
    whyFalcon: [
      "A one-time visit gets the same standard as our weekly routes — and the same local accountability. If something looks off after we leave, you're calling a Valley phone, not a national queue: 956-677-5087. Our work is backed by The Falcon Clear-Water Guarantee: if your water isn't clear and swim-ready, we make it right.",
    ],
    faqs: [
      {
        q: "How far in advance should I book before a party?",
        // TODO-CONFIRM lead times — blueprint's "3–5 days / 1–2 weeks" omitted.
        a: "The earlier the better, especially in summer when calendars fill fast. A pool that's basically clear needs less runway than one that's been sitting all season — and green water needs a multi-visit recovery, not a party-week miracle. Call 956-677-5087 with your date and we'll tell you straight whether it's doable.",
      },
      {
        q: "Is a one-time clean the same as your weekly service?",
        // TODO-CONFIRM exact scope match to the Soar plan checklist.
        a: "It's the same kind of full visit our weekly customers get — skim, brush, vacuum, baskets, water test, chemical balance — done once. If you like the result, that visit can roll straight into a plan.",
      },
      {
        q: "My pool is green — will one visit fix it?",
        a: "Usually no. Green water needs a multi-visit recovery — see our green pool cleanup service. We'll tell you honestly which one you need before you pay for anything.",
      },
      {
        q: "How much does it cost?",
        // TODO-CONFIRM starting price — quote-only fallback per blueprint.
        a: "It depends on your pool's size and condition. Call 956-677-5087 with a photo of your pool for the fastest quote — we quote before we start.",
      },
    ],
    related: ["pool-cleaning", "green-pool-cleanup", "pool-inspections"],
  },

  // ---- 3.6 Green Pool Cleanup ----
  {
    slug: "green-pool-cleanup",
    // TODO-CONFIRM before/after photos — "with before-and-after photos to
    // prove it" removed from the blueprint meta until capability is confirmed.
    title: "Green Pool Cleanup in the Rio Grande Valley, TX",
    metaDescription:
      "Green pool? We turn Valley swamps back into swimming pools. Serving McAllen, Edinburg, Mission & the RGV. Call 956-677-5087.",
    h1: "Green Pool Cleanup & Recovery",
    intro: [
      // TODO-CONFIRM before/after photos — "You'll get before-and-after photos
      // of the whole transformation" omitted from the blueprint draft.
      "A pool can turn green in a single Valley weekend. Triple-digit heat, a rain dump from a June storm, a filter that quietly gave up — algae here doesn't wait for an invitation. Green pool cleanup is a staged recovery, not a single mop-up: we kill the algae, clear the water, and get your chemistry stable so it doesn't come right back. Serving McAllen, Edinburg, Mission, and the entire Rio Grande Valley.",
    ],
    included: {
      items: [
        "Algae assessment & water test",
        "Shock treatment & algaecide protocol",
        "Brush-down of all surfaces",
        "Staged vacuuming as the water clears",
        "Filter clean / backwash during recovery",
        "Final balance & prevention plan",
        // TODO-CONFIRM before/after photo set — omitted (no photo capability
        // confirmed). TODO-CONFIRM drain-and-clean option for severe cases —
        // omitted until confirmed offered.
      ],
    },
    extraSections: [
      {
        heading: "Why Valley pools turn green so fast",
        subsections: [
          {
            heading: "Heat & sunlight",
            body: "Algae grows fastest in warm, sunlit water, and the Valley delivers both nearly year-round. Once pool water pushes past the mid-80s, chlorine burns off faster and algae multiplies faster — a pool that looks fine on Friday can be cloudy by Sunday and green by Wednesday. Summer here isn't a risk window; it's a siege.",
          },
          {
            heading: "Storm runoff & debris",
            body: "A Valley storm dumps two things into your pool at once: rainwater that dilutes your sanitizer and runoff carrying dirt, fertilizer, and organic debris — exactly what algae feeds on. Add a power outage that stops your pump for a day, and one June storm can flip a clear pool green almost overnight.",
          },
          {
            heading: "Circulation & filtration failures",
            body: "Algae loves still water. A pump that quietly failed, a filter clogged past usefulness, or a runtime set too short for South Texas heat all leave water sitting unsanitized. Many green pools we see weren't neglected — the equipment stopped doing its job, and nobody noticed until the color changed.",
          },
        ],
      },
      // TODO-CONFIRM photo assets — the blueprint's "Recent rescues across the
      // Valley" before/after gallery is omitted; no real job photos exist yet.
    ],
    whyFalcon: [
      "Green pools are practically a Valley specialty — we work in the climate that creates them, so we know the difference between a bloom one treatment can knock down and a swamp that needs a staged recovery. We tell you which one you have before you spend a dollar, and every recovery ends with a prevention plan, backed by The Falcon Clear-Water Guarantee.",
    ],
    faqs: [
      {
        q: "How long does it take to clear a green pool?",
        // TODO-CONFIRM typical day range + drain-and-clean option — the
        // blueprint's "X–X days" timeline is omitted until confirmed.
        a: "It depends on severity. A light green tint clears fastest; a black-green swamp takes longer and may call for a different approach. We assess the water on the first visit and give you a realistic timeline before any work starts.",
      },
      {
        q: "Is it safe to swim in a green pool?",
        a: "No. Algae itself usually won't hurt you, but green water means sanitizer has failed, so bacteria can thrive — and you can't see the bottom, which is a drowning hazard. Stay out until it's clear and balanced.",
      },
      {
        q: "How much does green pool cleanup cost?",
        // TODO-CONFIRM price range — quote-only fallback per blueprint.
        a: "It depends on severity and pool size — a weekend-old bloom and a season-old swamp are different jobs. We quote before we start, with no surprise add-ons. Call 956-677-5087 with a photo of the water for the fastest answer.",
      },
      {
        q: "Will it just turn green again?",
        a: "Not if the cause gets fixed. Every recovery ends with a prevention plan, and our weekly plans exist precisely so you never meet the swamp again — that's what The Falcon Clear-Water Guarantee is for.",
      },
    ],
    related: [
      "pool-cleaning",
      "pool-pump-filter-service",
      "one-time-pool-cleaning",
    ],
  },

  // ---- 3.7 Pool Equipment Repair ----
  {
    slug: "pool-equipment-repair",
    title: "Pool Equipment Repair in the Rio Grande Valley, TX",
    metaDescription:
      "Pool pump, filter, heater, and automation repair across McAllen, Edinburg & Mission. Diagnosed fast, fixed right. Call 956-677-5087.",
    h1: "Pool Equipment Repair",
    intro: [
      "When the pump goes quiet or the pressure gauge climbs, every hot Valley day works against you — still water turns green fast in South Texas heat. Falcon Pool Services diagnoses and repairs pool equipment across the Rio Grande Valley, and we'll tell you honestly when a repair makes sense and when replacement saves you money over the next two summers. Call 956-677-5087 and describe the symptom; we've probably heard it before.",
    ],
    extraSections: [
      {
        heading: "What we repair",
        // TODO-CONFIRM final repair list. The blueprint's brand note (brands
        // serviced + logo rights) is omitted — no equipment brand names render.
        bullets: [
          "Pool pumps & motors",
          "Filters — cartridge, sand, and DE",
          "Chlorinators & salt systems",
          "Heaters & heat pumps",
          "Pool lighting",
          "Timers & automation systems",
          "Valves & visible plumbing",
          "Skimmers & returns",
          "And more — if it's attached to your pool, ask.",
        ],
      },
    ],
    whyFalcon: [
      "Equipment failures in Valley heat are time-sensitive — still water doesn't stay clear long in South Texas — so we diagnose first and explain in plain words what failed and why. Repair or replace, we'll tell you straight which one makes sense, and we quote before we start. The work is backed by The Falcon Clear-Water Guarantee, and the phone that rings is local: 956-677-5087.",
    ],
    faqs: [
      {
        q: "My pump is humming but not moving water — what's wrong?",
        a: "Often a blocked impeller, a failing capacitor, or an air leak on the suction side. Shut it off to avoid burning the motor and call 956-677-5087 — running dry destroys pumps fast.",
      },
      {
        q: "Should I repair or replace my pool pump?",
        // TODO-CONFIRM pump-age threshold ("past X years") and the
        // variable-speed energy-savings claim — both omitted.
        a: "Rule of thumb: if the repair runs more than about half the cost of a new unit, or the pump is well into its old age, replacement usually wins. We'll tell you straight which side of the line yours is on before any work starts.",
      },
      {
        q: "Do you charge to diagnose the problem?",
        // TODO-CONFIRM diagnostic fee policy — no fee or "free" stated either way.
        a: "Ask when you call — we'll tell you exactly what to expect before anyone drives out, and we quote any repair before the work starts.",
      },
      {
        q: "How fast can you come out?",
        // TODO-CONFIRM response time — no numeric promise rendered.
        a: "Summer equipment failures are time-sensitive — still water turns green fast in this heat — so we prioritize them. Call 956-677-5087, describe the symptom, and we'll tell you when we can be there.",
      },
    ],
    related: ["pool-pump-filter-service", "leak-detection", "pool-cleaning"],
  },

  // ---- 3.8 Pool Pump & Filter Service ----
  {
    slug: "pool-pump-filter-service",
    title: "Pool Pump & Filter Service in the Rio Grande Valley, TX",
    metaDescription:
      "Filter cleans, sand changes, and pump tune-ups that prevent expensive failures. Serving McAllen, Edinburg & Mission. Call 956-677-5087.",
    h1: "Pool Pump & Filter Service",
    intro: [
      "Your filter and pump do the invisible work — and in the Valley they work overtime. Year-round swim season means year-round runtime, and our hard, mineral-heavy water is tough on cartridges and salt cells. Regular filter cleans and pump checkups are the cheapest insurance a pool owner can buy: they keep water clear, cut energy use, and catch small failures before they become a dead pump in a 102-degree week.",
    ],
    included: {
      // TODO-CONFIRM scope, incl. whether sand changes are offered.
      items: [
        "Cartridge deep-clean or DE recharge",
        "Sand changes",
        "Pump basket, seal & o-ring inspection",
        "Pressure & flow check",
        "Salt cell inspection & descale for hard-water buildup",
        "Timer & runtime review",
      ],
    },
    extraSections: [
      {
        heading: "Hard Valley water is hard on equipment",
        // TODO-CONFIRM descale frequency recommendation — none rendered.
        body: "RGV water carries heavy minerals. The calcium scale that shows up on your tile line is also building inside your salt cell and filter, where you can't see it. We descale and inspect on a schedule so it never becomes a replacement bill.",
      },
    ],
    whyFalcon: [
      "National maintenance schedules assume a pool that shuts down for winter and water that doesn't leave scale. Valley pools get neither. We service filters and pumps on a schedule built for year-round runtime and hard RGV water, and we back the result with The Falcon Clear-Water Guarantee — because clear water starts at the equipment pad.",
    ],
    faqs: [
      {
        q: "How often should a pool filter be cleaned in the RGV?",
        // TODO-CONFIRM month interval — "every X months" omitted.
        a: "More often than the national advice assumes. Valley pools run nearly year-round, and hard water plus storm debris load filters faster than the textbook schedule — sooner still after a storm or a green-pool recovery. We'll put yours on a schedule that matches how your pool actually runs.",
      },
      {
        q: "What does high filter pressure mean?",
        a: "Usually a dirty filter — about 8–10 PSI over your clean baseline means it's time for a clean. Chronically high pressure also strains the pump, so don't let it ride.",
      },
      {
        q: "Is this included in weekly plans?",
        // TODO-CONFIRM add-on availability for Glide/Soar — Apex filter cleans
        // already ship in the pool-cleaning entry, so that part stays.
        a: "Scheduled filter cleans are part of our Apex plan. On Glide or Soar, ask about filter service when you call and we'll set up what your pool needs.",
      },
    ],
    related: ["pool-equipment-repair", "pool-cleaning", "green-pool-cleanup"],
  },

  // ---- 3.9 Pool Leak Detection ----
  {
    slug: "leak-detection",
    title: "Pool Leak Detection in the Rio Grande Valley, TX",
    metaDescription:
      "Losing water fast? Professional pool leak detection in McAllen, Edinburg, Mission & the RGV. Find it before it gets expensive. Call 956-677-5087.",
    h1: "Pool Leak Detection",
    intro: [
      // TODO-CONFIRM ¼-inch-per-day evaporation benchmark — omitted from the
      // blueprint draft; no numeric water-loss threshold rendered.
      "Every Valley pool loses some water to evaporation — our heat guarantees it. But if the level keeps dropping faster than the weather explains, or your autofill never seems to rest, you may be paying for a leak twice: once on the water bill and again in chemicals washing down the drain. Falcon Pool Services handles pool leak detection across the Rio Grande Valley — liners, shells, fittings, and plumbing — and tells you exactly what the fix involves before any work starts.",
    ],
    included: {
      // TODO-CONFIRM detection methods, incl. pressure-testing capability.
      items: [
        "Evaporation-vs-leak bucket test verification",
        "Dye testing at fittings, lights, and skimmers",
        "Pressure testing of plumbing lines",
        "Equipment-pad inspection",
        // TODO-CONFIRM photos in findings — "with photos" dropped from the
        // blueprint's written-findings bullet.
        "Written findings with repair options",
      ],
    },
    whyFalcon: [
      "Leak detection rewards local experience: we know what August evaporation looks like here, so we won't cry leak when it's just summer doing summer things. You get straight findings, a plain-English explanation of the fix, and a quote before any repair starts — backed by The Falcon Clear-Water Guarantee. And the team doing the looking answers a local phone: 956-677-5087.",
    ],
    faqs: [
      {
        q: "How do I know if my pool is leaking or just evaporating?",
        a: "Try the bucket test: set a bucket of water on a step, mark both levels, and wait 24 hours with the pump off. If the pool dropped more than the bucket, call us — that's a leak.",
      },
      {
        q: "How much water loss is normal in the RGV?",
        // TODO-CONFIRM daily evaporation figure — no number rendered.
        a: "Real evaporation happens here — Valley heat and wind pull a surprising amount of water out of an uncovered pool in peak summer. The pattern matters more than any single number: loss that continues in mild, still weather points to a leak. The bucket test settles it.",
      },
      {
        q: "Can a leak damage my house or deck?",
        a: "Over time, yes — escaping water can undermine decking and the soil around your pool. Finding a leak early is dramatically cheaper than finding it late.",
      },
      {
        q: "Do you repair the leak too?",
        // TODO-CONFIRM in-house repair scope vs. referrals — no claim rendered.
        a: "Once we find the leak, you get written findings and repair options, with a plain explanation of what the fix involves before anything starts. Ask about your specific situation when you call.",
      },
    ],
    related: [
      "pool-equipment-repair",
      "pool-inspections",
      "pool-pump-filter-service",
    ],
  },

  // ---- 3.10 Pool Inspections ----
  {
    slug: "pool-inspections",
    title: "Pool Inspections in the Rio Grande Valley, TX",
    metaDescription:
      "Buying a home with a pool in Hidalgo County? Get a pool inspection before you close. McAllen, Edinburg & Mission. Call 956-677-5087.",
    h1: "Pool Inspections",
    intro: [
      // TODO-CONFIRM time on site — the blueprint's "the full hour it
      // deserves" implied a numeric on-site time, so it's softened here.
      // TODO-CONFIRM inspection credentials — none claimed.
      "A backyard pool can be the best line item on a Valley home listing — or a five-figure surprise waiting under blue water. A general home inspector typically gives the pool a glance; we give it the attention it deserves. Falcon Pool Services performs pool inspections across the Rio Grande Valley for home buyers, sellers, and owners who want a straight answer on what's solid, what's tired, and what it'll take to make right.",
    ],
    included: {
      // TODO-CONFIRM scope. No code-compliance claims rendered (legal review
      // pending) and the "photo report" deliverable is omitted until confirmed.
      items: [
        "Shell, tile & coping condition",
        "Decking & drainage around the pool",
        "Pump, filter, heater & electrical-pad check",
        "Visible plumbing & valves",
        "Water chemistry snapshot",
        "Safety items: drain covers, fencing and barriers, gates",
        "A written report you can take to the negotiating table",
      ],
    },
    extraSections: [
      {
        heading: "For buyers, sellers, and realtors",
        // TODO-CONFIRM turnaround time — omitted. "Real photos" claim also
        // omitted until photo capability is confirmed.
        body: "Buyers: know before you close. Sellers: a clean inspection report is a selling tool. Realtors: a pool question shouldn't stall your closing — tell us the option period when you call. One report, plain English.",
      },
    ],
    whyFalcon: [
      "We service and repair Valley pools every week, so we know what RGV hard water, heat, and storm seasons actually do to shells and equipment — and what “tired but fine” looks like versus “budget for this now.” You get a plain-English read with no stake in the sale, from the local team behind The Falcon Clear-Water Guarantee: 956-677-5087.",
    ],
    faqs: [
      {
        q: "Does a regular home inspection cover the pool?",
        a: "Usually only superficially — many home inspectors explicitly exclude pool equipment. A dedicated pool inspection covers the systems and safety items a general inspection skips.",
      },
      {
        q: "How long does a pool inspection take?",
        // TODO-CONFIRM hours on site + report delivery timeline — the
        // blueprint draft was entirely numeric, rewritten without numbers.
        a: "Long enough to do it right — we open up the equipment pad, check the shell, deck, and safety items, and write up what we find in plain English. Working against an option period? Tell us the dates when you call and we'll work with them.",
      },
      {
        q: "How much does it cost?",
        // TODO-CONFIRM flat rate — quote-only fallback per blueprint.
        a: "It depends on the pool and its equipment. Call 956-677-5087, tell us about the property and your timeline, and we'll quote it straight — no obligation.",
      },
    ],
    related: [
      "leak-detection",
      "pool-equipment-repair",
      "one-time-pool-cleaning",
    ],
  },

  // ---- 3.11 Commercial Pool Service ----
  {
    slug: "commercial-pool-service",
    title: "Commercial Pool Service in the Rio Grande Valley, TX",
    metaDescription:
      "Pool maintenance for HOAs, apartments, and hotels in McAllen, Edinburg, Mission & the RGV. Documented service, one local contact. Call 956-677-5087.",
    h1: "Commercial Pool Service",
    intro: [
      // TODO-CONFIRM segments served. TODO-CONFIRM compliance/certification
      // claims (e.g. CPO) — none rendered anywhere on this page.
      "A community pool isn't a luxury line item — it's a liability you're responsible for and an amenity your residents judge you on. Falcon Pool Services provides commercial pool service across the Rio Grande Valley for HOAs, apartment communities, hotels, and gyms, with documented visits and water-test logs you can produce when the health inspector or the board asks. One local account contact. One local number: 956-677-5087.",
    ],
    included: {
      items: [
        "Scheduled cleaning & chemical balancing sized to bather load",
        "Documented water-test logs per visit",
        "Equipment monitoring & repair coordination",
        "Storm-season prep and post-storm recovery for amenity pools",
        // TODO-CONFIRM incident-response support — omitted until confirmed.
      ],
    },
    extraSections: [
      {
        heading: "Who we serve",
        // TODO-CONFIRM segments served
        bullets: [
          "HOAs & community pools",
          "Apartment & condo communities",
          "Hotels & short-term rentals",
          "Gyms & fitness centers",
          "Property managers",
        ],
      },
    ],
    whyFalcon: [
      "A commercial pool problem needs a person, not a ticket number. We're a Valley operation: one local account contact, one local number — 956-677-5087 — and service records you can put in front of a board or an inspector. The work is backed by The Falcon Clear-Water Guarantee.",
    ],
    faqs: [
      {
        q: "Can you take over mid-season from another company?",
        // TODO-CONFIRM onboarding process details — "without closing the pool"
        // claim omitted.
        a: "Yes. We start by assessing and documenting the pool's current condition so you have a clean baseline, then build the service routine from there. Tell us what's been going on when you call — it won't be the first messy handoff we've seen.",
      },
      {
        q: "Do you provide the documentation our inspector requires?",
        // TODO-CONFIRM exact documentation + export format.
        a: "Every visit is documented with a water test and service record. Requirements vary by property type and inspector, so tell us what you need to produce when you call and we'll confirm our records cover it.",
      },
      // TODO-CONFIRM certifications — the blueprint's "Are your technicians
      // certified for commercial pools?" FAQ (CPO) is dropped entirely; no
      // honest answer exists until certifications are verified. Replaced with
      // a storm-season FAQ built from the confirmed-safe included scope.
      {
        q: "What happens to our pool during storm season?",
        a: "June to November is real here. Commercial service includes storm-season prep and post-storm recovery, so the amenity your residents count on comes back online as quickly as the water allows — without you chasing a vendor after a hurricane.",
      },
    ],
    related: ["pool-cleaning", "pool-equipment-repair", "green-pool-cleanup"],
    commercial: true,
  },
];

export function getServiceContent(slug: string): ServiceContent | undefined {
  return serviceContent.find((s) => s.slug === slug);
}
