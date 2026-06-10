import type { Metadata } from "next";
import { business } from "@/data/business";

/**
 * Per-page metadata helper — title formula per research/seo-playbook.md §3:
 * front-loaded keywords + geo, brand suffix "| Falcon Pool Services",
 * self-referencing canonical, OG/Twitter tags.
 *
 * Pages pass the keyword part only; the brand suffix is appended here.
 */
export function pageMetadata({
  title,
  description,
  path,
  titleAbsolute = false,
  article,
}: {
  /** Title WITHOUT the brand suffix, e.g. "Pool Cleaning Service in McAllen, TX" */
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/services/pool-cleaning/" */
  path: string;
  /** Use `title` verbatim — for the few blueprint titles that carry their
   *  own brand placement (about, contact) and would double the suffix. */
  titleAbsolute?: boolean;
  /** Blog posts only: switches openGraph to `type: "article"` with
   *  published/modified timestamps (mirrors the BlogPosting JSON-LD dates).
   *  Omitted → `type: "website"`, exactly as before (backward compatible). */
  article?: { publishedTime: string; modifiedTime?: string };
}): Metadata {
  const fullTitle = titleAbsolute ? title : `${title} | ${business.name}`;
  return {
    // `absolute` bypasses the root layout's title.template — the brand
    // suffix is appended here, and the template would double it.
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: business.name,
      locale: "en_US",
      // og:type article for blog posts (Next Metadata supports the article
      // timestamps only under type "article"), website everywhere else.
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
