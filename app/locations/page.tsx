import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { RgvMap } from "@/components/locations/RgvMap";
import {
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/icons";
import { business, cta, serviceAreaCities } from "@/data/business";
import { locations } from "@/data/locations";

// Blueprint §3.13 exact title/meta (facts sourced from data/business.ts).
export const metadata = pageMetadata({
  title: `Service Areas — ${business.locationCities.slice(0, -1).join(", ")} & ${business.locationCities.at(-1)}, TX`,
  description: `${business.name} covers the Rio Grande Valley: ${business.locationCities.join(", ")}, and nearby communities. One local number: ${business.phone.display}.`,
  path: "/locations/",
});

/**
 * Locations index per blueprint §3.13 — the Poolwerx-style "near you" finder
 * scoped strictly to the RGV (playbook §1.7): H1 + intro, three rich city
 * cards, the bounded Valley map (Leaflet/OSM, no API keys), and the
 * "also serving" service-area band. Static page; the map is the only JS.
 */
export default function LocationsPage() {
  return (
    <>
      {/* BreadcrumbList (playbook §5.4) */}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations" },
        ])}
      />

      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          <h1 className="font-display text-display-lg text-falcon-navy sm:text-display-xl">
            Pool Service Across the Rio Grande Valley
          </h1>
          {/* TODO-CONFIRM coverage — the blueprint's "odds are we already
              drive past you every week" claim is softened to an invitation;
              "based in" became "service locations in" (location type
              unconfirmed — never claim a base/storefront). */}
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            One Valley team, one phone number, the whole Rio Grande Valley.
            {" "}{business.name} has service locations in{" "}
            {business.locationCities.slice(0, -1).join(", ")} and{" "}
            {business.locationCities.at(-1)}, and serves pools across the
            region. Find your city below — and if your town isn&rsquo;t
            listed, call{" "}
            <a
              href={business.phone.href}
              className="font-semibold whitespace-nowrap text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
            >
              {business.phone.display}
            </a>{" "}
            and ask. The Valley&rsquo;s a big place; the answer is usually yes.
          </p>
        </div>
      </Section>
      <WaveDivider hero crest="left" from="foam" to="white" />

      {/* §3.13 #2 — three rich city cards: hook + phone + Learn More */}
      <Section variant="white">
        <SectionHeading
          title="Find your city"
          sub="Three service locations, one local crew — pick the page for your side of the Valley."
          center
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {locations.map((location) => (
            <article
              key={location.slug}
              className="card-sheen group relative flex flex-col rounded-wave bg-white p-6 shadow-card focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-valley-deep"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
                <MapPinIcon className="size-6" />
              </span>
              <h2 className="mt-4 font-display text-display-sm text-falcon-navy">
                <Link
                  href={`/locations/${location.slug}/`}
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {location.city}, {location.state}
                </Link>
              </h2>
              <p className="mt-2 grow leading-relaxed text-charcoal/80">
                {location.blurb}
              </p>
              {/* Phone link sits above the stretched card link (z-10) so
                  both stay clickable */}
              <a
                href={business.phone.href}
                className="relative z-10 mt-4 inline-flex items-center gap-1.5 font-semibold text-valley-deep hover:text-falcon-navy"
              >
                <PhoneIcon className="size-4" />
                {business.phone.display}
              </a>
              <span className="mt-2 inline-flex items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 group-hover:text-falcon-navy">
                {cta.learnMore}
                <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover:translate-x-0.5" />
              </span>
            </article>
          ))}
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.13 #3 — the bounded RGV map (Leaflet + OSM, facade-loaded) */}
      <Section variant="foam">
        <SectionHeading
          title="Find us on the Valley map"
          sub="Pins mark our three service-location cities — service runs Valley-wide."
          center
        />
        <RgvMap className="mt-10" />
      </Section>
      <WaveDivider crest="left" from="foam" to="white" />

      {/* §3.13 #4 — "also serving": the confirmed service-area cities */}
      <Section variant="white">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading title="Also serving the whole Valley" center />
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {serviceAreaCities.map((city) => (
              <li
                key={city}
                className="rounded-full bg-pool-foam px-4 py-1.5 text-sm font-semibold text-falcon-navy"
              >
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-charcoal/80">
            …and nearby communities across {business.serviceAreaLabel}.
          </p>
          <Button
            variant="secondary"
            href={business.phone.href}
            className="mt-6"
          >
            <PhoneIcon className="size-5" />
            {cta.call}
          </Button>
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="navy" />

      <CtaBand />
    </>
  );
}
