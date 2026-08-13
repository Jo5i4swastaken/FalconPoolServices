import { business } from "@/data/business";
import { blogAuthor, getCategory, postPath, type BlogPost } from "@/data/blog";
import type { Location } from "@/data/locations";
import type { LocationContent } from "@/data/locationContent";

/**
 * JSON-LD builders per research/seo-playbook.md §5, with the no-invented-facts
 * policy (findings.md Placeholder Policy) applied:
 *
 * - Only CONFIRMED facts become literals: business name, phone, the three
 *   service-location cities, and the RGV service area. Everything the
 *   playbook example marks TODO-CONFIRM is OMITTED from the output object —
 *   never emitted as a placeholder string — each omission noted inline.
 * - Every value derives from data/business.ts or the passed objects; no
 *   business facts are hardcoded here.
 */

/** "+19566775087" → "+1-956-677-5087" (playbook §5 telephone format). */
function formatTelephone(e164: string): string {
  const digits = e164.replace(/^\+1/, "");
  return `+1-${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

/**
 * LocalBusiness node for a city page (playbook §5.2), one per city with a
 * unique `@id`. `HomeAndConstructionBusiness` is the closest accepted
 * LocalBusiness subtype for pool services.
 */
export function localBusinessJsonLd(
  location: Location,
  content: LocationContent
): Record<string, unknown> {
  const pageUrl = `${business.domain}/locations/${location.slug}/`;

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${pageUrl}#localbusiness`,
    name: `${business.name} – ${location.city}`,
    url: pageUrl,
    telephone: formatTelephone(business.phone.e164),
    // Locality-only address (playbook §5.2: "if no physical address, omit
    // streetAddress and lean on areaServed").
    // TODO-CONFIRM streetAddress — no street addresses confirmed; never invent.
    // TODO-CONFIRM postalCode — no ZIP codes confirmed.
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.state,
      addressCountry: "US",
    },
    areaServed: [location.city, ...content.nearbyCities].map((name) => ({
      "@type": "City",
      name,
    })),
    // Must match the homepage Organization node's @id — see
    // organizationJsonLd() below (playbook §5.1); keep
    // `${business.domain}/#organization` in sync between the two.
    parentOrganization: { "@id": `${business.domain}/#organization` },
    // TODO-CONFIRM geo — OMITTED: we only hold city-center coordinates
    // (data/locations.ts), not a business position; emitting them would
    // assert an invented location.
    // TODO-CONFIRM image — OMITTED: no real location photo exists yet.
    // TODO-CONFIRM openingHoursSpecification — OMITTED: hours unconfirmed
    // (business.hours is null).
    // TODO-CONFIRM priceRange — OMITTED: no pricing confirmed (quote-only).
    // TODO-CONFIRM aggregateRating/review — OMITTED: add ONLY when real
    // first-party reviews are displayed on the page; never fabricate.
  };
}

/**
 * Sitewide Organization node, homepage only (playbook §5.1). The `@id` is the
 * anchor every other node points at: localBusinessJsonLd's parentOrganization,
 * serviceJsonLd's provider, and blogPostingJsonLd's publisher all reference
 * `${business.domain}/#organization` — keep them in sync.
 */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${business.domain}/#organization`,
    name: business.name,
    url: `${business.domain}/`,
    telephone: formatTelephone(business.phone.e164),
    // RGV service area is a confirmed fact (data/business.ts).
    areaServed: { "@type": "Place", name: "Rio Grande Valley, TX" },
    // Absolute URL required here (playbook §5.1) — relative paths are not
    // resolvable by consumers that read the node out of page context.
    logo: `${business.domain}/logo.svg`,
    // TODO-CONFIRM sameAs — OMITTED: no Facebook/Instagram/GBP profile URLs
    // confirmed; never link invented profiles.
  };
}

/**
 * BreadcrumbList for every page below the homepage (playbook §5.4). Items
 * mirror the page's VISIBLE breadcrumb trail; the last item (current page)
 * typically passes no `path`, so it gets a name but no `item` URL — exactly
 * the playbook §5.4 example shape.
 */
export function breadcrumbJsonLd(
  items: { name: string; path?: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      // Absolute URL from the centralized domain; omit entirely when the
      // crumb has no path (current page).
      ...(crumb.path ? { item: `${business.domain}${crumb.path}` } : {}),
    })),
  };
}

/**
 * Service node for a service page (playbook §5.3). `description` is the
 * service's real meta/card description from data/serviceContent.ts — the
 * caller passes it so this builder never imports page copy.
 */
export function serviceJsonLd(
  service: { slug: string; name: string },
  description: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    url: `${business.domain}/services/${service.slug}/`,
    // Reference (not duplicate) the homepage Organization node (§5.1/§5.3).
    provider: { "@id": `${business.domain}/#organization` },
    areaServed: { "@type": "Place", name: "Rio Grande Valley, TX" },
    description,
  };
}

/**
 * FAQPage node (playbook §5.5). Apply ONLY where the same Q&A pairs are
 * visibly rendered on the page (FaqSection) — Google's FAQ rich-result policy.
 */
export function faqJsonLd(
  faqs: { q: string; a: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/**
 * BlogPosting node for a blog post (playbook §5.6, with the more specific
 * BlogPosting subtype of Article). Takes the post as a parameter — never
 * imports data/blogContent.ts, so it stays decoupled from the post copy.
 */
export function blogPostingJsonLd(post: BlogPost): Record<string, unknown> {
  const url = `${business.domain}${postPath(post)}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.datePublished,
    // Per playbook §5.6 both dates ship; an unedited post's dateModified is
    // honestly its publish date.
    dateModified: post.dateModified ?? post.datePublished,
    mainEntityOfPage: url,
    url,
    // TODO-CONFIRM named human author — playbook §5.6 wants a real person
    // (beat Poolwerx's generic-brand byline for E-E-A-T). Until one is
    // confirmed, the team byline as an Organization is the only honest
    // author node; never invent a person (data/blog.ts blogAuthor).
    author: { "@type": blogAuthor.schemaType, name: blogAuthor.name },
    // Inline name/url (not a bare @id ref): the Organization node lives only
    // on the homepage, so validators reading the post page alone can't
    // resolve the reference — they require publisher.name on the spot.
    // publisher.logo is inlined for the same reason as name/url above.
    publisher: {
      "@type": "Organization",
      "@id": `${business.domain}/#organization`,
      name: business.name,
      url: `${business.domain}/`,
      logo: `${business.domain}/logo.svg`,
    },
    // Category display name (data/blog.ts registry), e.g. "Seasonal & Storms".
    articleSection: getCategory(post.category)?.name ?? post.category,
    // TODO-CONFIRM image — OMITTED: no featured-image assets exist yet
    // (playbook §5.6 marks it TODO); add the absolute URL once real images
    // ship.
  };
}
