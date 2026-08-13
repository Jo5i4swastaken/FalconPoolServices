import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { organizationJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { DiveArc } from "@/components/decor/DiveArc";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { GuaranteeBand } from "@/components/sections/GuaranteeBand";
import { PlansTeaser } from "@/components/sections/Plans";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceGrid } from "@/components/sections/ServiceCards";
import { TrustRow } from "@/components/sections/TrustRow";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { ArrowRightIcon, PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";
import { getPostBySlug, postPath, type BlogPost } from "@/data/blog";

// Blueprint §3.1 exact title/meta. TODO-CONFIRM "free" (same gate as the
// locked cta.quote label).
export const metadata = pageMetadata({
  title: "Pool Cleaning & Repair in the Rio Grande Valley, TX",
  // "&" not ", and": 157 chars — inside the §3 150–160 description budget.
  description: `Weekly pool cleaning, green pool cleanup, and equipment repair across McAllen, Edinburg & Mission. Call ${business.name} at ${business.phone.display} for a free quote.`,
  path: "/",
});

// §3.1 S3 card one-liners — top 6 services only (internal-linking rules).
// TODO-CONFIRM (green card): the blueprint's "before-and-after proof
// included" tail is held back until a real photo library exists.
const homeServiceSlugs = [
  "pool-cleaning",
  "green-pool-cleanup",
  "pool-equipment-repair",
  "one-time-pool-cleaning",
  "pool-pump-filter-service",
  "commercial-pool-service",
];

const homeCardLines: Record<string, string> = {
  "pool-cleaning": "Skim, brush, vacuum, balance. Every week, like clockwork.",
  "green-pool-cleanup":
    "From swamp to swim-ready — we've seen worse, promise.",
  "pool-equipment-repair":
    "Pumps, filters, heaters, automation — diagnosed and fixed.",
  "one-time-pool-cleaning": "Party this weekend? We'll have the pool ready.",
  "pool-pump-filter-service":
    "The quiet maintenance that prevents loud repair bills.",
  "commercial-pool-service": "HOAs, apartments, and hotels across the Valley.",
};

// §3.1 S10 launch topics (playbook §8 topics 1/2/4) — the three real
// Phase 5 posts, resolved defensively so a renamed slug can't break home.
const blogTeasers = [
  "rgv-hard-water-pool-guide",
  "hurricane-season-pool-prep-checklist",
  "why-rgv-pools-turn-green-summer",
]
  .map((slug) => getPostBySlug(slug))
  .filter((p): p is BlogPost => Boolean(p));

// "McAllen, Edinburg, and Mission" — sourced from data, never hardcoded.
const cityList = `${business.locationCities.slice(0, -1).join(", ")}, and ${
  business.locationCities[business.locationCities.length - 1]
}`;

// Shared prose-link style on light bands (matches services hub).
const proseLink =
  "font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy";

export default function HomePage() {
  return (
    <>
      {/* Sitewide Organization node — homepage ONLY (playbook §5.1); every
          other page's JSON-LD references its @id. No breadcrumb on home. */}
      <JsonLd data={organizationJsonLd()} />

      {/* S1 — Hero (§3.1, ask). No photo assets exist (TODO-CONFIRM photo
          library), so this is a pure CSS/SVG water hero: navy band, aqua
          gradient glows, bubble drift. Orange appears only on the primary
          CTA. "Se habla español" stays off while seHablaEspanol is false. */}
      <Section variant="navy" className="relative overflow-hidden">
        {/* underwater light: two soft aqua/blue glows, aria-hidden */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[-12%] size-[24rem] rounded-full bg-splash-aqua/15 blur-3xl sm:size-[32rem]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-[-18%] size-[22rem] rounded-full bg-valley-blue/25 blur-3xl sm:size-[28rem]"
        />
        <Bubbles placement="top-right" className="size-32 sm:size-52" />
        <Bubbles placement="bottom-left" className="size-20 sm:size-32" />
        <div className="relative max-w-3xl py-6 sm:py-10">
          <h1 className="font-display text-display-lg sm:text-display-xl">
            Pool Care Built for the Rio Grande Valley
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            Weekly cleaning, repairs, and green-pool rescues for McAllen,
            Edinburg, Mission, and the whole Valley — where pool season never
            really ends.
          </p>
          {/* TODO-CONFIRM tagline pick (blueprint §1.5 shortlist) */}
          <p className="mt-4 inline-flex items-center gap-3 font-display text-lg font-bold text-splash-aqua">
            <DiveArc className="h-4 w-auto" />
            {business.tagline}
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
      <WaveDivider hero crest="left" from="navy" to="white" />

      {/* S2 — Trust row (reassure): confirmed-fact fallback cards (§3.1 S2) */}
      <Section variant="white" className="py-10 sm:py-12">
        <TrustRow />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* S3 — Services grid (ask): top 6 services */}
      <Section variant="foam">
        <SectionHeading
          title="What can we take off your plate?"
          center
          className="mb-10"
        />
        <ServiceGrid slugs={homeServiceSlugs} lines={homeCardLines} />
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      {/* S4 — Why Falcon / local story (reassure).
          TODO-CONFIRM ownership/team framing. */}
      <Section variant="white">
        <SectionHeading title="The Valley is our backyard too" />
        <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-charcoal/85">
          <p>
            Franchise pool companies service the RGV from a national playbook.
            We live here. We know what 100-degree Augusts do to chlorine, what
            hard Valley water does to your tile line, and what a June storm
            drops into your deep end. {business.name} is based in {cityList}{" "}
            and serves the whole Rio Grande Valley — one local team, one local
            number:{" "}
            <a
              href={business.phone.href}
              className={`whitespace-nowrap ${proseLink}`}
            >
              {business.phone.display}
            </a>
            .
          </p>
          <p>
            Get to know us on the{" "}
            <Link href="/about/" className={proseLink}>
              about page
            </Link>
            , or read exactly what we promise in{" "}
            <Link href="/guarantee/" className={proseLink}>
              {business.guarantee.name}
            </Link>
            .
          </p>
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* S5 — Plans teaser (ask). The blueprint's "Honest pricing. No
          contracts." heading is gated: TODO-CONFIRM rate card + no-contract
          policy before either claim ships. */}
      <Section variant="foam">
        <SectionHeading
          title="Simple plans. Straight answers."
          center
          className="mb-10"
        />
        <PlansTeaser />
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      {/* S6 — Guarantee band (reassure) */}
      <Section variant="white">
        <GuaranteeBand />
      </Section>
      <WaveDivider crest="right" from="white" to="navy" />

      {/* S7 — Green-to-clean feature (reassure + ask), navy accent band.
          TODO-CONFIRM photo library — blueprint S7 before/after sliders ship
          when real job photos exist; until then this is a text feature. */}
      <Section variant="navy" className="relative overflow-hidden">
        <Bubbles placement="bottom-right" className="size-24 sm:size-40" />
        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="font-display text-display">
            Green to clean — it&rsquo;s kind of our specialty.
          </h2>
          <DiveArc className="mx-auto mt-3 h-4 w-auto text-splash-aqua" />
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            A swamp-green pool looks hopeless. It isn&rsquo;t — it&rsquo;s a
            staged recovery: shock, scrub, filter, and rebalance until the
            water is clear and swim-ready, not just &ldquo;better.&rdquo;
          </p>
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            See how a{" "}
            <Link
              href="/services/green-pool-cleanup/"
              className="font-semibold text-splash-aqua underline decoration-splash-aqua/60 decoration-2 underline-offset-2 hover:text-white"
            >
              green pool cleanup
            </Link>{" "}
            works, start to finish.
          </p>
        </div>
      </Section>
      <WaveDivider crest="left" from="navy" to="white" />

      {/* S8 — Testimonials: OMITTED per blueprint §3.1 S8 guidance. No real,
          permissioned reviews exist yet and fabricating them is forbidden;
          the Google-review fallback band is also gated (TODO-CONFIRM GBP
          link). Add this band back once 3+ real reviews (or the GBP link)
          are confirmed. */}

      {/* S9 — Service area (ask). No map: Phase 4 owns map embeds. */}
      <Section variant="white">
        <WhereWeWork heading="Serving the Rio Grande Valley" />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* S10 — Blog teaser (reassure). TODO Phase 5: point to real post
          slugs instead of /blog/. */}
      <Section variant="foam">
        <SectionHeading
          title="Valley pool know-how"
          center
          className="mb-10"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogTeasers.map((post) => (
            <article
              key={post.slug}
              className="card-sheen group relative flex flex-col rounded-wave bg-white p-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-valley-deep"
            >
              <h3 className="grow font-display text-display-sm text-falcon-navy">
                <Link
                  href={postPath(post)}
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {post.title}
                </Link>
              </h3>
              <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 group-hover:text-falcon-navy">
                {cta.learnMore}
                <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover:translate-x-0.5" />
              </span>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href="/blog/" className={proseLink}>
            Browse all Valley pool tips
          </Link>
        </p>
      </Section>
      <WaveDivider crest="left" from="foam" to="navy" />

      {/* S11 — Final CTA band (navy; footer below is navy too, no divider) */}
      <CtaBand />
    </>
  );
}
