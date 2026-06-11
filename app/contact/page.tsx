import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { ContactForm } from "@/components/contact/ContactForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { business } from "@/data/business";

// Blueprint §3.17 exact title/meta — title carries its own brand placement.
// TODO-CONFIRM same-day callback (business.callbackPromise).
export const metadata = pageMetadata({
  title: `Contact Falcon Pool Services | ${business.phone.display}`,
  titleAbsolute: true,
  description: `Get a pool service quote in McAllen, Edinburg, or Mission. Call ${business.phone.display} or send the form — a Valley local calls you back the same business day.`,
  path: "/contact/",
});

const telLinkClasses =
  "font-semibold whitespace-nowrap text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy";

export default function ContactPage() {
  return (
    <>
      {/* BreadcrumbList (playbook §5.4) */}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact" },
        ])}
      />

      {/* §3.17.1 — H1 + intro. Tone dial 1–2: zero cleverness. */}
      <Section variant="foam">
        <div className="max-w-3xl">
          <h1 className="font-display text-display-lg text-falcon-navy sm:text-display-xl">
            Talk to a Valley Local
          </h1>
          {/* TODO-CONFIRM same-day callback — promise phrasing sources from
              business.callbackPromise. */}
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            No phone tree, no national call center. Call{" "}
            <a href={business.phone.href} className={telLinkClasses}>
              {business.phone.display}
            </a>{" "}
            or send the form below, and someone from our Valley team{" "}
            {business.callbackPromise}.
          </p>
          {/* Spanish hook gated on confirmed Spanish-speaking staff
              (§1.4, differentiator #1) — ships when the flag flips. */}
          {business.seHablaEspanol && (
            <p className="mt-3 text-lg leading-relaxed text-charcoal/85" lang="es">
              ¿Prefiere hablar en español? Llámenos al{" "}
              <a href={business.phone.href} className={telLinkClasses}>
                {business.phone.display}
              </a>
              .
            </p>
          )}

          {/* The page's primary conversion path: prominent click-to-call.
              (The form backend is unconfigured — business.formEndpoint.) */}
          <a
            href={business.phone.href}
            className="mt-8 inline-flex w-full flex-wrap items-center gap-4 rounded-wave bg-white p-5 shadow-card transition duration-150 ease-water hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-valley-deep sm:w-auto sm:p-6"
          >
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
              <PhoneIcon className="size-7" />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-wide text-charcoal/70 uppercase">
                Fastest way to reach us
              </span>
              <span className="block font-display text-display-sm text-falcon-navy sm:text-display">
                {business.phone.display}
              </span>
            </span>
          </a>
        </div>
      </Section>
      <WaveDivider hero crest="left" from="foam" to="white" />

      {/* §3.17.2 — quote form + §3.17.3 contact details */}
      <Section variant="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,20rem)] lg:gap-16">
          <div>
            <SectionHeading
              title="Request a quote online"
              sub="Tell us about your pool and how to reach you."
              className="mb-8"
            />
            <ContactForm />
          </div>

          {/* §3.17.3 contact block: phone always; email/hours/address render
              only once confirmed in data/business.ts (all null today —
              TODO-CONFIRM). */}
          <aside aria-label="Contact details">
            <h2 className="font-display text-display-sm text-falcon-navy">
              Contact details
            </h2>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="font-bold text-falcon-navy">Phone</dt>
                <dd className="mt-1">
                  <a href={business.phone.href} className={telLinkClasses}>
                    {business.phone.display}
                  </a>
                </dd>
              </div>
              {/* TODO-CONFIRM email (business.email is null) */}
              {business.email !== null && (
                <div>
                  <dt className="font-bold text-falcon-navy">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${business.email}`}
                      className={telLinkClasses}
                    >
                      {business.email}
                    </a>
                  </dd>
                </div>
              )}
              {/* TODO-CONFIRM hours (business.hours is null) */}
              {business.hours !== null && (
                <div>
                  <dt className="font-bold text-falcon-navy">Hours</dt>
                  <dd className="mt-1 text-charcoal/80">{business.hours}</dd>
                </div>
              )}
            </dl>
            {/* TODO-CONFIRM street addresses (business.addresses is null) —
                until confirmed, state the service-area model plainly. */}
            <p className="mt-6 flex gap-2.5 leading-relaxed text-charcoal/80">
              <MapPinIcon className="mt-1 size-5 shrink-0 text-valley-blue" />
              <span>
                {business.name} serves the Rio Grande Valley from McAllen,
                Edinburg, and Mission.
              </span>
            </p>
          </aside>
        </div>
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      {/* §3.17.4 — service-area summary. NO map embed (Phase 4). */}
      <Section variant="foam">
        <WhereWeWork />
      </Section>
      <WaveDivider crest="left" from="foam" to="navy" />

      {/* Final band — tone stays plain. */}
      <CtaBand
        title="Rather just talk it through?"
        sub="Call and describe what's going on — we'll point you to the right fix."
      />
    </>
  );
}
