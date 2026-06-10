/**
 * Weekly-plan tiers (blueprint §3.1 S5 + §3.4) — GLIDE / SOAR / APEX names
 * are final (original). TODO-CONFIRM: every tier's scope against Falcon's
 * real offering, and the rate card. Until pricing is confirmed the site
 * ships the quote-only fallback (blueprint S5 build note) — no `price`
 * field exists on purpose; add one only when the CTO confirms the rate card.
 *
 * Deliberately omitted from `includes` until confirmed (blueprint §5):
 * photo service reports (differentiator 6) and the no-contract pledge —
 * neither may ship as copy anywhere until operationally confirmed.
 */

export type Plan = {
  slug: string;
  name: string;
  tagline: string;
  /** One-line summary for teaser cards (homepage S5, services hub) */
  summary: string;
  /** Full inclusion bullets for the /services/pool-cleaning/ comparison */
  includes: string[];
  /** Rendered above `includes` on the comparison ("Everything in X, plus:") */
  buildsOn?: string;
  /** "Most popular" badge (Sunset Coral, §4.1) */
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    slug: "glide",
    name: "Glide",
    tagline: "Chemistry handled.",
    summary:
      "Weekly water testing and chemical balancing — you handle the skimming.",
    includes: [
      "Weekly water testing",
      "Chlorine, pH & alkalinity balancing",
      "Chemical dosing log",
      "You handle skimming and vacuuming",
    ],
  },
  {
    slug: "soar",
    name: "Soar",
    tagline: "The full weekly clean.",
    summary:
      "Everything in Glide plus the full physical clean, every single week.",
    buildsOn: "Everything in Glide, plus:",
    includes: [
      "Surface skim & debris removal",
      "Brush walls & tile line",
      "Vacuum floor",
      "Empty skimmer & pump baskets",
      "Visual equipment check",
    ],
    popular: true,
  },
  {
    slug: "apex",
    name: "Apex",
    tagline: "Never think about your pool again.",
    summary:
      "The works: chemicals included, filter cleans, and storm-season checkups.",
    buildsOn: "Everything in Soar, plus:",
    includes: [
      "All chemicals included",
      "Scheduled filter cleans",
      "Hard-water scale watch on tile lines",
      "Pre- and post-storm checkups in hurricane season",
      "Priority scheduling",
    ],
  },
];

/** Plan-table footnote (blueprint §3.1 S5, photo-report claim omitted —
 *  TODO-CONFIRM capability). Guarantee wording sources from data/business.ts. */
export const planFootnote =
  "Pricing is quoted to your pool's size and condition — tell us about your pool and we'll quote it straight, no obligation.";
