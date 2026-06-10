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
}: {
  /** Title WITHOUT the brand suffix, e.g. "Pool Cleaning Service in McAllen, TX" */
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/services/pool-cleaning/" */
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${business.name}`;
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
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
