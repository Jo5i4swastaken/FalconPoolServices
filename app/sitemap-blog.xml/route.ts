import { routesForBucket, urlsetXml } from "@/lib/routes";

/**
 * sitemap-blog.xml (playbook §1.2): post URLs only (the /blog/ index lives in
 * sitemap-pages.xml). The only bucket with <lastmod> — posts carry real
 * datePublished/dateModified in data. Child of the /sitemap.xml index.
 */
export const dynamic = "force-static";

export function GET(): Response {
  return new Response(urlsetXml(routesForBucket("blog")), {
    headers: { "Content-Type": "application/xml" },
  });
}
