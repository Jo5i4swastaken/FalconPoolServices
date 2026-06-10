import { business } from "@/data/business";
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
    // Must match the Organization node's @id that Phase 5 adds on the
    // homepage (playbook §5.1). PHASE 5: keep `${business.domain}/#organization`
    // in sync with the homepage Organization JSON-LD.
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
