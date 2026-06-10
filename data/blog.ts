import { business } from "@/data/business";
import type { FaqItem } from "@/data/serviceContent";
import { posts } from "@/data/blogContent";

/**
 * Blog taxonomy + post schema (Phase 5), per research/seo-playbook.md §2/§8
 * and research/site-blueprint.md §3.15. URL shape: /blog/{category}/{slug}/
 * (category in path, like Poolwerx's /blog/how-to/…). No separate category
 * archive pages at launch — the index filters in place (thin-archive rule,
 * playbook §9).
 *
 * Post copy lives in data/blogContent.ts; this file owns types, the category
 * registry, the author entity, and lookup helpers.
 */

export type CategorySlug =
  | "maintenance"
  | "water-quality"
  | "seasonal"
  | "equipment"
  | "local";

export type BlogCategory = {
  slug: CategorySlug;
  name: string;
  /** One-liner for filter chips / category intros */
  blurb: string;
};

/** Taxonomy per blueprint §3.15 (TODO-CONFIRM final taxonomy, playbook §2).
 *  "Seasonal & Storms" is the hurricane-content home — uncontested locally. */
export const blogCategories: BlogCategory[] = [
  {
    slug: "maintenance",
    name: "Maintenance",
    blurb: "Keeping a Valley pool clean without it running your weekend.",
  },
  {
    slug: "water-quality",
    name: "Water Quality",
    blurb: "Chemistry, clarity, and what RGV hard water does to everything.",
  },
  {
    slug: "seasonal",
    name: "Seasonal & Storms",
    blurb: "Hurricane prep, storm recovery, and the ten-month swim season.",
  },
  {
    slug: "equipment",
    name: "Equipment",
    blurb: "Pumps, filters, and the machinery that keeps water moving.",
  },
  {
    slug: "local",
    name: "Local",
    blurb: "Costs, questions, and pool life specific to the Rio Grande Valley.",
  },
];

/**
 * Post author. TODO-CONFIRM a real named human author + bio (E-E-A-T —
 * playbook §5.6 explicitly wants Falcon to beat Poolwerx's generic-brand
 * author). Until a name is confirmed, the team byline is the only honest
 * option — never invent a person.
 */
export const blogAuthor = {
  name: `The ${business.name} Team`,
  /** schema.org type for the Article author node */
  schemaType: "Organization" as const,
};

/** Body blocks. `p` text supports inline internal links written as
 *  `[link text](/services/pool-cleaning/)` — rendered by the post template;
 *  internal root-relative hrefs only. */
export type PostBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] };

export type PostSection = {
  /** H2; omit for the lead section (renders right under the H1) */
  heading?: string;
  blocks: PostBlock[];
};

export type BlogPost = {
  slug: string;
  category: CategorySlug;
  /** H1 / link text — also the page <title> keyword part (brand suffix is
   *  appended by lib/seo.ts) */
  title: string;
  /** ≤160 chars, ends with a CTA or the phone number (playbook §3) */
  metaDescription: string;
  /** Card/teaser text on the index + related grids (1–2 sentences) */
  excerpt: string;
  /** ISO date, e.g. "2026-06-10" */
  datePublished: string;
  dateModified?: string;
  /** Exactly one post: the index's featured slot (blueprint §3.15) */
  featured?: boolean;
  sections: PostSection[];
  /** Rendered visibly via FaqSection AND emitted as FAQPage JSON-LD */
  faqs: FaqItem[];
  /** 2–3 sibling post slugs (playbook §6: 3–4 related posts per post) */
  related: string[];
  /** Location slugs this post is most relevant to — feeds the city pages'
   *  "pool care reading" cross-links (playbook §6 improvement b) */
  cities: string[];
};

export function postPath(post: BlogPost): string {
  return `/blog/${post.category}/${post.slug}/`;
}

export function getCategory(slug: string): BlogCategory | undefined {
  return blogCategories.find((c) => c.slug === slug);
}

export function getPost(
  category: string,
  slug: string
): BlogPost | undefined {
  return posts.find((p) => p.category === category && p.slug === slug);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Posts tagged to a city, for location-page cross-links */
export function getPostsForCity(citySlug: string): BlogPost[] {
  return posts.filter((p) => p.cities.includes(citySlug));
}

/** Newest first (datePublished, then title for stable order) */
export function sortedPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) =>
      b.datePublished.localeCompare(a.datePublished) ||
      a.title.localeCompare(b.title)
  );
}
