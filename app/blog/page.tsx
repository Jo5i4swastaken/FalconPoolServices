import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FeaturedPostCard } from "@/components/blog/FeaturedPostCard";
import { FilterablePostGrid } from "@/components/blog/FilterablePostGrid";
import { business } from "@/data/business";
import { sortedPosts } from "@/data/blog";

// Blueprint §3.15 exact title/meta. The blueprint title carries its own
// brand suffix, so titleAbsolute bypasses lib/seo.ts's appended suffix
// (it would otherwise double to "… | Falcon Pool Services | Falcon Pool
// Services").
export const metadata = pageMetadata({
  title: `Pool Care Tips for Rio Grande Valley Pool Owners | ${business.name}`,
  description: `Hard water, hurricane prep, algae season: pool care advice written for the RGV, by the local team at ${business.name}. Call ${business.phone.display}.`,
  path: "/blog/",
  titleAbsolute: true,
});

// Shared prose-link style on light bands (matches services hub / homepage).
const proseLink =
  "font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy";

/**
 * Blog index per blueprint §3.15: H1 + intro → featured post slot →
 * filterable card grid by category → final CTA band. No category archive
 * pages — the grid filters in place (thin-archive rule, playbook §9).
 *
 * §3.15 blocks intentionally held back:
 * - "New posts twice a month" cadence claim — TODO-CONFIRM cadence before
 *   promising a schedule; the intro ships without it.
 * - Newsletter capture ("One useful pool email a month") — TODO-CONFIRM
 *   email tooling + sender address; never collect emails nothing sends to.
 */
export default function BlogIndexPage() {
  const posts = sortedPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return (
    <>
      {/* BreadcrumbList (§5.4) — matches the other hub pages */}
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog" }])}
      />
      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          <h1 className="font-display text-display-lg text-falcon-navy sm:text-display-xl">
            Valley Pool Know-How
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            Pool advice written for here — not for Phoenix, not for Florida.
            Hard Valley water, ten-month swim seasons, June storms that drop
            half a mesquite tree in your deep end: this is the stuff national
            pool blogs skip. Every post comes from the same local team that
            answers{" "}
            <a
              href={business.phone.href}
              className={`whitespace-nowrap ${proseLink}`}
            >
              {business.phone.display}
            </a>
            .
          </p>
        </div>
      </Section>
      <WaveDivider hero crest="left" from="foam" to="white" />

      {/* §3.15.2 — featured slot: the post flagged `featured`, else newest */}
      {featured && (
        <>
          <Section variant="white">
            <SectionHeading title="Start here" className="mb-8" />
            <FeaturedPostCard post={featured} />
          </Section>
          <WaveDivider crest="right" from="white" to="foam" />
        </>
      )}

      {/* §3.15.3 — filterable grid of the remaining posts */}
      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="bottom-left" className="size-20 sm:size-32" />
        <div className="relative">
          <SectionHeading
            title="Browse by topic"
            sub="Five topics, one rule: if it doesn't apply to a Rio Grande Valley pool, we don't write it."
            center
            className="mb-10"
          />
          <FilterablePostGrid posts={rest} />
        </div>
      </Section>
      <WaveDivider crest="left" from="foam" to="navy" />

      <CtaBand title="Rather have someone just handle all of this?" />
    </>
  );
}
