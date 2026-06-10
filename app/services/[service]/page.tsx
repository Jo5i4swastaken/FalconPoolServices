import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PlanComparison } from "@/components/sections/Plans";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceGrid } from "@/components/sections/ServiceCards";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";
import { services, getService } from "@/data/services";
import { getServiceContent, type ExtraSection } from "@/data/serviceContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const content = getServiceContent(service);
  if (!content) return {};
  return pageMetadata({
    title: content.title,
    description: content.metaDescription,
    path: `/services/${content.slug}/`,
  });
}

function Extra({ section }: { section: ExtraSection }) {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading title={section.heading} />
      {section.body && (
        <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
          {section.body}
        </p>
      )}
      {section.bullets && (
        <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {section.bullets.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckIcon className="mt-1 size-4 shrink-0 text-valley-blue" />
              <span className="leading-snug text-charcoal/85">{item}</span>
            </li>
          ))}
        </ul>
      )}
      {section.subsections && (
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {section.subsections.map((sub) => (
            <div key={sub.heading}>
              <h3 className="font-display text-lg font-bold text-falcon-navy">
                {sub.heading}
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal/80">
                {sub.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Service page per the blueprint §3.3 anatomy: intro → what's included →
 * extra angle blocks → how it works → why Falcon → FAQ → related services →
 * where we work → final CTA. Bands alternate white/foam joined by wave
 * dividers with alternating crests (§4.3); content comes entirely from
 * data/serviceContent.ts.
 */
export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const data = getService(service);
  const content = getServiceContent(service);
  if (!data || !content) notFound();

  const quoteLabel = content.commercial ? cta.quoteCommercial : cta.quote;

  // §3.3 section order; optional blocks drop out per service.
  const bands: { key: string; node: React.ReactNode }[] = [];

  bands.push({
    key: "included",
    node: content.showPlanComparison ? (
      <div>
        <SectionHeading
          title="What's included"
          sub="Three plans, one promise: you pick how hands-off to be, we keep the water swim-ready."
          center
          className="mb-10"
        />
        <PlanComparison />
      </div>
    ) : (
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="What's included" />
        {content.included?.intro && (
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            {content.included.intro}
          </p>
        )}
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {content.included?.items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckIcon className="mt-1 size-4 shrink-0 text-valley-blue" />
              <span className="leading-snug text-charcoal/85">{item}</span>
            </li>
          ))}
        </ul>
        {content.included?.note && (
          <p className="mt-6 text-charcoal/75">{content.included.note}</p>
        )}
      </div>
    ),
  });

  for (const [i, extra] of (content.extraSections ?? []).entries()) {
    bands.push({ key: `extra-${i}`, node: <Extra section={extra} /> });
  }

  bands.push({
    key: "how",
    node: <HowItWorks commercial={content.commercial} />,
  });

  bands.push({
    key: "why",
    node: (
      <div className="mx-auto max-w-3xl">
        <SectionHeading title={`Why choose ${business.name}`} />
        {content.whyFalcon.map((paragraph) => (
          <p
            key={paragraph.slice(0, 32)}
            className="mt-5 text-lg leading-relaxed text-charcoal/85"
          >
            {paragraph}
          </p>
        ))}
        {/* TODO-CONFIRM guarantee terms — prose link, not a CTA button
            (the 4 locked button labels don't cover this) */}
        <p className="mt-5 text-lg text-charcoal/85">
          Read{" "}
          <a
            href="/guarantee/"
            className="font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
          >
            {business.guarantee.name}
          </a>
          .
        </p>
      </div>
    ),
  });

  bands.push({
    key: "faq",
    node: <FaqSection faqs={content.faqs} />,
  });

  bands.push({
    key: "related",
    node: (
      <div>
        <SectionHeading title="Related services" center className="mb-10" />
        <ServiceGrid slugs={[...content.related]} />
      </div>
    ),
  });

  bands.push({ key: "where", node: <WhereWeWork /> });

  // Alternate white/foam after the foam header band.
  const variantAt = (i: number): SectionVariant =>
    i % 2 === 0 ? "white" : "foam";

  return (
    <>
      {/* Service (§5.3 — description is the page's real meta description) +
          BreadcrumbList (§5.4) + FAQPage (§5.5 — the same Q&A renders
          visibly in the FaqSection band below) */}
      <JsonLd data={serviceJsonLd(data, content.metaDescription)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: data.name },
        ])}
      />
      <JsonLd data={faqJsonLd(content.faqs)} />

      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          <h1 className="font-display text-display-lg text-falcon-navy sm:text-display-xl">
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
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/contact/" size="lg">
              {quoteLabel}
            </Button>
            <Button variant="secondary" size="lg" href={business.phone.href}>
              <PhoneIcon className="size-5" />
              {cta.call}
            </Button>
          </div>
        </div>
      </Section>
      <WaveDivider hero crest="left" from="foam" to={variantAt(0)} />

      {bands.map((band, i) => (
        <div key={band.key}>
          <Section variant={variantAt(i)}>{band.node}</Section>
          <WaveDivider
            crest={i % 2 === 0 ? "right" : "left"}
            from={variantAt(i)}
            to={i === bands.length - 1 ? "navy" : variantAt(i + 1)}
          />
        </div>
      ))}

      <CtaBand commercial={content.commercial} />
    </>
  );
}
