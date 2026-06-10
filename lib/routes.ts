import { business } from "@/data/business";
import { postPath } from "@/data/blog";
import { posts } from "@/data/blogContent";
import { locations } from "@/data/locations";
import { services } from "@/data/services";

/**
 * SINGLE SOURCE OF TRUTH for the site's indexable routes, built from the data
 * files so sitemaps can never drift from generateStaticParams. Buckets mirror
 * the playbook §1.2/§2 split-by-type sitemap plan:
 *
 * - "pages"     → sitemap-pages.xml     (home, hubs, blog index, info/legal)
 * - "locations" → sitemap-locations.xml (locations index + 3 city pages, §1.2)
 * - "blog"      → sitemap-blog.xml      (posts)
 *
 * EXCLUDED on purpose (playbook §2/§9): /thank-you/ (noindexed post-form
 * page — also robots-disallowed in app/robots.ts).
 *
 * `lastmod` only where it is honest: blog posts carry real datePublished/
 * dateModified from data; static pages have no tracked modification date, so
 * they omit it rather than fake one.
 *
 * The shared XML serializers for the /sitemap*.xml route handlers live at the
 * bottom of this file (kept together with the inventory so the sitemap shape
 * has exactly one home).
 */

export type SitemapBucket = "pages" | "locations" | "blog";

export type IndexableRoute = {
  /** Root-relative path WITH trailing slash (next.config.ts trailingSlash) */
  path: string;
  bucket: SitemapBucket;
  /** ISO date — blog posts only (see honesty rule above) */
  lastmod?: string;
};

export const indexableRoutes: IndexableRoute[] = [
  // ---- Static pages (playbook §2 architecture) ----
  { path: "/", bucket: "pages" },
  { path: "/services/", bucket: "pages" },
  // Blog INDEX sits in "pages"; only posts live in sitemap-blog.xml.
  { path: "/blog/", bucket: "pages" },
  { path: "/about/", bucket: "pages" },
  { path: "/contact/", bucket: "pages" },
  { path: "/guarantee/", bucket: "pages" },
  { path: "/privacy-policy/", bucket: "pages" },

  // ---- Locations: index + city pages share a bucket (playbook §1.2:
  // "sitemap-locations.xml (3 city pages + index)") ----
  { path: "/locations/", bucket: "locations" },
  ...locations.map(
    (location): IndexableRoute => ({
      path: `/locations/${location.slug}/`,
      bucket: "locations",
    })
  ),

  // ---- Service pages from the registry ----
  ...services.map(
    (service): IndexableRoute => ({
      path: `/services/${service.slug}/`,
      bucket: "pages",
    })
  ),

  // ---- Blog posts — the only routes with an honest lastmod ----
  ...posts.map(
    (post): IndexableRoute => ({
      path: postPath(post),
      bucket: "blog",
      lastmod: post.dateModified ?? post.datePublished,
    })
  ),
];

export function routesForBucket(bucket: SitemapBucket): IndexableRoute[] {
  return indexableRoutes.filter((route) => route.bucket === bucket);
}

// ---------------------------------------------------------------------------
// XML serializers shared by the app/sitemap*.xml route handlers
// ---------------------------------------------------------------------------

const XML_DECLARATION = '<?xml version="1.0" encoding="UTF-8"?>';
const SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9";

/** &-escape for XML text nodes (URLs can legally contain `&`). */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** One child sitemap: `<urlset>` of absolute URLs (playbook §1.2). */
export function urlsetXml(routes: IndexableRoute[]): string {
  const urls = routes
    .map((route) => {
      const loc = `<loc>${escapeXml(`${business.domain}${route.path}`)}</loc>`;
      const lastmod = route.lastmod
        ? `<lastmod>${escapeXml(route.lastmod)}</lastmod>`
        : "";
      return `  <url>${loc}${lastmod}</url>`;
    })
    .join("\n");
  return `${XML_DECLARATION}\n<urlset xmlns="${SITEMAP_NS}">\n${urls}\n</urlset>\n`;
}

/** The /sitemap.xml index pointing at the per-type children (playbook §1.2). */
export function sitemapIndexXml(childFilenames: string[]): string {
  const sitemaps = childFilenames
    .map(
      (filename) =>
        `  <sitemap><loc>${escapeXml(
          `${business.domain}/${filename}`
        )}</loc></sitemap>`
    )
    .join("\n");
  return `${XML_DECLARATION}\n<sitemapindex xmlns="${SITEMAP_NS}">\n${sitemaps}\n</sitemapindex>\n`;
}
