/**
 * ENTIRE PAGE TODO-CONFIRM: guarantee existence, terms, and remedies require
 * ownership + legal sign-off before launch (blueprint §3.12, open item #3).
 * Structure ships so the CTO reviews real copy; every clause below is a
 * draft. The guarantee name/promise source from data/business.ts only.
 */
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { DropletStep } from "@/components/decor/DropletStep";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { CheckIcon, PhoneIcon, ShieldDropletIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";

// Blueprint §3.12 title/meta (suffix appended by pageMetadata).
export const metadata = pageMetadata({
  title: business.guarantee.name,
  description: `If your water isn't clear and swim-ready, we make it right. Read the plain-English terms of the Falcon Clear-Water Guarantee. Call ${business.phone.display}.`,
  path: "/guarantee/",
});

/**
 * §3.12.3 "How we keep it" — DRAFT steps. The blueprint's "photo report
 * after every visit so problems can't hide" step is TODO-CONFIRM
 * (operational capability unverified) and replaced with the safe version.
 */
const steps: { title: string; body: string }[] = [
  {
    title: "Weekly testing & balancing",
    body: "Chemistry checked and corrected on every visit — Valley heat and hard water never get a head start.",
  },
  {
    title: "Proactive equipment & circulation checks",
    body: "We keep an eye on your pump, filter, and flow before small issues turn into cloudy-water issues.",
  },
  {
    // TODO-CONFIRM photo reports (§3.12.3) — claim omitted.
    title: "We tell you what we found, every visit",
    body: "You'll always know what we did and what we saw on your service day.",
  },
];

// §3.12.4 — DRAFT conditions. TODO-CONFIRM every term with ownership +
// legal before launch; the study's rule: a bold promise is made safe by
// precise conditions.
const terms: string[] = [
  "You're on an active Falcon plan in good standing.",
  "Your equipment is in working order.",
  "Your pump runs as long as we recommend for your pool.",
  "We can reach the pool on your service day.",
  "Severe-weather debris events are handled as recovery work, not guarantee claims.",
];

export default function GuaranteePage() {
  return (
    <>
      {/* BreadcrumbList (playbook §5.4) — name matches the visible H1.
          No FAQPage here: this page renders no FaqSection (§5.5 rule). */}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: business.guarantee.name },
        ])}
      />

      {/* §3.12.1 — hero: bold promise up top (tone dial 3). The blueprint's
          "no contracts hold you here" clause is dropped — TODO-CONFIRM the
          no-contract policy before any mention ships. */}
      <Section variant="navy" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative mx-auto max-w-3xl text-center">
          <ShieldDropletIcon className="mx-auto size-14 text-splash-aqua" />
          <h1 className="mt-5 font-display text-display-lg sm:text-display-xl">
            {business.guarantee.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            Here&rsquo;s the deal: if you&rsquo;re on a Falcon plan and your
            water isn&rsquo;t clear and swim-ready, we fix it — on us.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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
      <WaveDivider hero crest="left" from="navy" to="white" />

      {/* §3.12.2 — what we promise (DRAFT, hedged). The blueprint's
          "extra visits, extra labor, chemicals included?" breakdown is
          omitted — TODO-CONFIRM what the remedy covers. */}
      <Section variant="white">
        <SectionHeading title="What we promise" center />
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-charcoal/85">
          Clear, balanced, swim-ready water — that&rsquo;s the job on every
          Falcon plan. If algae blooms or your water clouds while you&rsquo;re
          on an active plan, we come back and make it right at no charge.
          That&rsquo;s the whole promise, and the terms below are short enough
          to actually read.
        </p>
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.12.3 — how we keep it */}
      <Section variant="foam">
        <SectionHeading title="How we keep it" center />
        <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col items-center text-center"
            >
              <DropletStep number={i + 1} />
              <h3 className="mt-4 font-display text-display-sm text-falcon-navy">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal/80">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      {/* §3.12.4 — the plain-English terms.
          TODO-CONFIRM every term with ownership + legal. */}
      <Section variant="white">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            title="The plain-English terms"
            sub="The guarantee applies when:"
          />
          <ul className="mt-8 space-y-4">
            {terms.map((term) => (
              <li key={term} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
                  <CheckIcon className="size-4" />
                </span>
                <span className="leading-relaxed text-charcoal/85">
                  {term}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.12.5 — coverage links to the 3 city pages */}
      <Section variant="foam">
        <WhereWeWork heading="Covered everywhere we work" />
      </Section>
      <WaveDivider crest="left" from="foam" to="navy" />

      {/* §3.12.6 — final CTA band */}
      <CtaBand />
    </>
  );
}
