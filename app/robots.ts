import type { MetadataRoute } from "next";
import { business } from "@/data/business";

/**
 * robots.txt per playbook §1.1, adapted for a static Next export: there is no
 * CMS, so no /wp-admin/-style infrastructure paths exist to block — the only
 * disallow is /thank-you/ (post-form page, also noindexed per §9; belt and
 * suspenders). Never block CSS/JS (§1.1). One declared sitemap: the index.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/thank-you/",
    },
    sitemap: `${business.domain}/sitemap.xml`,
  };
}
