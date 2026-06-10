import { sitemapIndexXml } from "@/lib/routes";

/**
 * Sitemap INDEX per playbook §1.2/§2 — a hand-rolled route handler instead of
 * app/sitemap.ts because Next's metadata sitemap can't emit a <sitemapindex>.
 * Per-type children let GSC report index coverage per template ("are my
 * location pages indexed?" in one click).
 */
export const dynamic = "force-static";

const CHILD_SITEMAPS = [
  "sitemap-pages.xml",
  "sitemap-locations.xml",
  "sitemap-blog.xml",
];

export function GET(): Response {
  return new Response(sitemapIndexXml(CHILD_SITEMAPS), {
    headers: { "Content-Type": "application/xml" },
  });
}
