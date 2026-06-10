import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { DiveArc } from "@/components/decor/DiveArc";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";

// Blueprint §3.16 exact title/meta — title carries its own brand placement.
export const metadata = pageMetadata({
  title: "About Falcon Pool Services | RGV Pool Experts",
  titleAbsolute: true,
  description: `Meet the local team keeping Rio Grande Valley pools clear all year. Based in McAllen, Edinburg & Mission. Call ${business.phone.display}.`,
  path: "/about/",
});

/**
 * §3.16.4 "How we work" values. The blueprint's "same tech, same day" and
 * "photo report after every visit" one-liners are TODO-CONFIRM (operational
 * capability unverified) — these cards ship the confirmed-safe versions.
 */
const values: { title: string; body: string }[] = [
  {
    title: "Show up",
    // TODO-CONFIRM "same tech, same day, every week" (§3.16.4) — held back.
    body: "Weekly means every week — your pool doesn't take days off, so neither does the route.",
  },
  {
    title: "Show your work",
    // TODO-CONFIRM photo reports (§3.16.4, differentiator #6) — held back.
    body: "You'll always know what we did and what we found on your service day.",
  },
  {
    title: "Say it straight",
    body: "If you don't need a service, we'll tell you.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* BreadcrumbList (playbook §5.4) */}
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About" }])}
      />

      {/* §3.16.1 — H1 + origin framing. The blueprint H1 "The Valley's Pool
          People, Born and Based Here" is shortened: "Born and Based Here" is
          gated on the TODO-CONFIRM ownership story. Sand White band — the
          designated warm About background (§4.1). */}
      {/* TODO-CONFIRM founder story (§3.16.1) — the intro below is hedged
          framing only; no founder facts ship until ownership confirms. */}
      <Section variant="sand" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          <h1 className="font-display text-display-lg text-falcon-navy sm:text-display-xl">
            The Valley&rsquo;s Pool People
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            Here&rsquo;s what bothered us about pool service in the Valley:
            national franchises running the RGV from a corporate playbook, and
            local operators who genuinely care but can&rsquo;t be reached when
            something goes sideways. Falcon Pool Services set out to be both
            things at once — local enough to know your street, your hard
            water, and what August does to a pool here, and professional
            enough that you always know what happened on your service day. One
            Valley team, one phone number, pools across McAllen, Edinburg,
            Mission, and beyond.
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
      <WaveDivider hero crest="left" from="sand" to="white" />

      {/* §3.16.2 — Why the falcon? Blueprint copy near-verbatim (original,
          fact-free, safe to ship). Paired with the dive-arc motif. */}
      <Section variant="white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-display text-falcon-navy">
            Why the falcon?
          </h2>
          <DiveArc className="mx-auto mt-3 h-5 w-auto text-splash-aqua" />
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            Falcons hunt by sight — nothing gets past them. That&rsquo;s the
            standard for every visit: sharp eyes on your water, your tile
            line, your equipment pad. (Also: have you seen one? Great-looking
            bird.)
          </p>
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="sand" />

      {/* §3.16.3 "Meet the team" — OMITTED. No confirmed names, photos, or
          bios; never stock-photo a fake team. Restore once real team
          content (with releases) is confirmed. */}

      {/* §3.16.4 — How we work: 3 values */}
      <Section variant="sand">
        <SectionHeading title="How we work" center className="mb-10" />
        <div className="grid gap-6 sm:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-wave bg-white p-6 shadow-card"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
                <CheckIcon className="size-6" />
              </span>
              <h3 className="mt-4 font-display text-display-sm text-falcon-navy">
                {value.title}
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal/80">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </Section>
      <WaveDivider crest="left" from="sand" to="white" />

      {/* §3.16.5 — Credentials & coverage. Credentials (licensing,
          insurance, certifications) OMITTED — all TODO-CONFIRM; publish
          nothing unverified. Coverage ships now. */}
      <Section variant="white">
        <WhereWeWork />
        <p className="mt-8 text-center text-charcoal/80">
          And wherever we work, the same promise applies — read{" "}
          <Link
            href="/guarantee/"
            className="font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
          >
            {business.guarantee.name}
          </Link>
          .
        </p>
      </Section>
      <WaveDivider crest="right" from="white" to="navy" />

      {/* §3.16.6 — final CTA band */}
      <CtaBand />
    </>
  );
}
