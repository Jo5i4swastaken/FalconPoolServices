import { routesForBucket, urlsetXml } from "@/lib/routes";

/**
 * sitemap-pages.xml (playbook §1.2): home, services hub + service pages,
 * blog index, about, contact, guarantee, privacy policy. Child of the
 * /sitemap.xml index. No <lastmod> — static pages have no tracked
 * modification date (lib/routes.ts honesty rule).
 */
export const dynamic = "force-static";

export function GET(): Response {
  return new Response(urlsetXml(routesForBucket("pages")), {
    headers: { "Content-Type": "application/xml" },
  });
}
