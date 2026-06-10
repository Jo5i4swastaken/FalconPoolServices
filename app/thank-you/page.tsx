import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { DiveArc } from "@/components/decor/DiveArc";
import { PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";

/**
 * Post-submit thank-you page (blueprint §3.17.5) — the form's `_next`
 * redirect target once business.formEndpoint is configured.
 *
 * Metadata is hand-rolled (not pageMetadata): noindexed per the SEO
 * playbook, so it needs robots control and no canonical/OG treatment.
 */
export const metadata: Metadata = {
  title: { absolute: `Thank You | ${business.name}` },
  description: `Got it — a Valley local calls you back. Pool emergency? Call ${business.phone.display}.`,
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <Section variant="foam" className="py-20 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        {/* Form success is one of the 3 permitted falcon-motif delight
            moments (§4.8.2) — the dive-arc, not the 404 mascot. */}
        <DiveArc className="mx-auto h-8 w-auto text-splash-aqua" />
        <h1 className="mt-6 font-display text-display-lg text-falcon-navy sm:text-display-xl">
          Got it.
        </h1>
        {/* TODO-CONFIRM same-day callback — wording sources from
            business.callbackPromise. */}
        <p className="mt-4 text-lg leading-relaxed text-charcoal/85">
          A real person from our Valley team {business.callbackPromise}.
        </p>
        <p className="mt-8 font-bold text-falcon-navy">
          Pool emergency? Call us right now:
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Button variant="secondary" size="lg" href={business.phone.href}>
            <PhoneIcon className="size-5" />
            {cta.call}
          </Button>
        </div>
        <p className="mt-8">
          <Link
            href="/"
            className="font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
          >
            Back to the homepage
          </Link>
        </p>
      </div>
    </Section>
  );
}
