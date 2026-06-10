import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { localBusinessJsonLd } from "@/lib/jsonld";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceGrid } from "@/components/sections/ServiceCards";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";
import { locations, getLocation } from "@/data/locations";
import { getLocationContent } from "@/data/locationContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const content = getLocationContent(city);
  if (!content) return {};
  return pageMetadata({
    title: content.title,
    description: content.metaDescription,
    path: `/locations/${content.slug}/`,
  });
}

/**
 * City landing page per blueprint §3.14 / playbook §1.6 anatomy, gated by
 * the Placeholder Policy: H1 + unique localized intro → service-location
 * details (phone only — no address/hours until confirmed) → curated
 * "Pool services in {City}" cards → "Areas we serve near {City}" →
 * city FAQ → cross-links to the other two cities → final CTA.
 * All copy from data/locationContent.ts; LocalBusiness JSON-LD from
 * lib/jsonld.ts (confirmed facts only).
 *
 * §3.14 blocks intentionally absent until confirmed (TODO-CONFIRM):
 * street address / hours / per-city map (no physical location facts),
 * "Meet the team" (no names/photos), reviews (none real — never fabricate).
 * BreadcrumbList JSON-LD ships with the Phase 5 sitewide schema pass.
 */
export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = getLocation(city);
  const content = getLocationContent(city);
  if (!data || !content) notFound();

  const jsonLd = JSON.stringify(localBusinessJsonLd(data, content))
    // Escape "<" so the inline script can never be broken out of.
    .replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          {/* Visible breadcrumb (playbook §1.6); schema version in Phase 5 */}
          <nav aria-label="Breadcrumb" className="text-sm text-charcoal/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-falcon-navy">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/locations/" className="hover:text-falcon-navy">
                  Locations
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-falcon-navy">
                {data.city}, {data.state}
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-display-lg text-falcon-navy sm:text-display-xl">
            {content.h1}
          </h1>
          {content.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-5 text-lg leading-relaxed text-charcoal/85"
            >
              {paragraph}
            </p>
          ))}

          {/* Service-location details block — phone is the only confirmed
              NAP fact. TODO-CONFIRM street address + hours: render nothing
              until they exist in data/business.ts; never invent. */}
          <p className="mt-6 inline-flex items-center gap-2 rounded-pebble bg-white px-4 py-2.5 text-sm font-semibold text-falcon-navy shadow-card">
            <MapPinIcon className="size-4 text-valley-blue" />
            Service location — {data.city}, {data.state}, serving{" "}
            {business.serviceAreaLabel}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/contact/" size="lg">
              {cta.quote}
            </Button>
            <Button variant="secondary" size="lg" href={business.phone.href}>
              <PhoneIcon className="size-5" />
              {cta.call}
            </Button>
          </div>
        </div>
      </Section>
      <WaveDivider hero crest="left" from="foam" to="white" />

      {/* Curated per-city service list (playbook §1.6) → global pages */}
      <Section variant="white">
        <SectionHeading
          title={`Pool services in ${data.city}`}
          sub={`What ${data.city} pools ask us for most — every service runs on the same one local number.`}
          center
        />
        <div className="mt-10">
          <ServiceGrid slugs={[...content.serviceSlugs]} />
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* Areas served near {City} — confirmed serviceAreaCities towns only.
          TODO-CONFIRM ZIPs/route coverage before listing anything finer. */}
      <Section variant="foam">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading title={`Areas we serve near ${data.city}`} center />
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {content.nearbyCities.map((town) => (
              <li
                key={town}
                className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-falcon-navy shadow-card"
              >
                {town}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-charcoal/80">
            Close to {data.city} but not on the list? Call{" "}
            <a
              href={business.phone.href}
              className="font-semibold whitespace-nowrap text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
            >
              {business.phone.display}
            </a>{" "}
            — we serve {business.serviceAreaLabel}.
          </p>
        </div>
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      <Section variant="white">
        <FaqSection
          faqs={content.faqs}
          heading={`${data.city} pool questions, answered`}
        />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* Cross-links to the two sibling city pages (§3.14 anatomy) */}
      <Section variant="foam">
        <WhereWeWork
          heading="Our other Valley locations"
          exclude={data.slug}
        />
      </Section>
      <WaveDivider crest="left" from="foam" to="navy" />

      <CtaBand
        title={`Ready for a clear pool in ${data.city}?`}
      />
    </>
  );
}
