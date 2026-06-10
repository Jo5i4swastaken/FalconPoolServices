import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { GuaranteeBand } from "@/components/sections/GuaranteeBand";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PlansTeaser } from "@/components/sections/Plans";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceGrid } from "@/components/sections/ServiceCards";
import { TrustRow } from "@/components/sections/TrustRow";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";

// Blueprint §3.2 exact title/meta.
export const metadata = pageMetadata({
  title: "Pool Services in McAllen, Edinburg & Mission, TX",
  description: `Weekly cleaning plans, green pool recovery, equipment repair, leak detection, and more — across the Rio Grande Valley. Call ${business.phone.display}.`,
  path: "/services/",
});

// Hub-grid one-liners (§3.2.3): the six homepage S3 lines + the two extras.
// TODO-CONFIRM (green card): the blueprint's "before-and-after proof
// included" line is held back until photo capability is confirmed.
const cardLines: Record<string, string> = {
  "pool-cleaning": "Skim, brush, vacuum, balance. Every week, like clockwork.",
  "green-pool-cleanup": "From swamp to swim-ready — we've seen worse, promise.",
  "pool-equipment-repair":
    "Pumps, filters, heaters, automation — diagnosed and fixed.",
  "one-time-pool-cleaning": "Party this weekend? We'll have the pool ready.",
  "pool-pump-filter-service":
    "The quiet maintenance that prevents loud repair bills.",
  "commercial-pool-service": "HOAs, apartments, and hotels across the Valley.",
  "leak-detection":
    "Losing more than an inch a week? Let's find out where it's going.",
  "pool-inspections":
    "Buying a home with a pool in Hidalgo County? Know before you close.",
};

export default function ServicesPage() {
  return (
    <>
      {/* BreadcrumbList (playbook §5.4) */}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services" },
        ])}
      />

      {/* §3.2.1 — H1 + intro */}
      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          <h1 className="font-display text-display-lg text-falcon-navy sm:text-display-xl">
            Pool Services for the Rio Grande Valley
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            From a once-a-week clean to a full green-pool rescue, Falcon Pool
            Services covers everything a Valley pool needs to stay swim-ready
            in a climate that never gives it a break. Pick a service below, or
            call{" "}
            <a
              href={business.phone.href}
              className="font-semibold whitespace-nowrap text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
            >
              {business.phone.display}
            </a>{" "}
            and describe what&rsquo;s going on — we&rsquo;ll point you to the
            right fix, even if the answer is &ldquo;you don&rsquo;t need us
            yet.&rdquo;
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

      {/* §3.2.2 — trust cards (confirmed-fact fallbacks, see TrustRow) */}
      <Section variant="white" className="py-10 sm:py-12">
        <TrustRow />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.2.3 — full 8-service grid. The blueprint's "What can we take off
          your plate?" H2 belongs to homepage S3; the hub gets its own. */}
      <Section variant="foam">
        <SectionHeading
          title="Everything a Valley pool needs"
          center
          className="mb-10"
        />
        <ServiceGrid lines={cardLines} />
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      {/* §3.2.4 — universal 3-step module */}
      <Section variant="white">
        <HowItWorks />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.2.5 — plans teaser */}
      <Section variant="foam">
        <SectionHeading
          title="Weekly plans for every kind of pool owner"
          sub="Glide, Soar, or Apex — from chemistry-only to never-think-about-it-again."
          center
          className="mb-10"
        />
        <PlansTeaser />
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      {/* §3.2.6 — guarantee band */}
      <Section variant="white">
        <GuaranteeBand />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.2.7 — where we work */}
      <Section variant="foam">
        <WhereWeWork />
      </Section>
      <WaveDivider crest="left" from="foam" to="navy" />

      {/* §3.2.8 — final CTA band */}
      <CtaBand />
    </>
  );
}
