import { routesForBucket, urlsetXml } from "@/lib/routes";

/**
 * sitemap-locations.xml (playbook §1.2: "3 city pages + index") — the
 * money-page bucket, isolated so its index coverage is readable at a glance
 * in GSC. Child of the /sitemap.xml index.
 */
export const dynamic = "force-static";

export function GET(): Response {
  return new Response(urlsetXml(routesForBucket("locations")), {
    headers: { "Content-Type": "application/xml" },
  });
}
