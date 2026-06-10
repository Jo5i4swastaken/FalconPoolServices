import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Bubbles } from "@/components/decor/Bubbles";
import { PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";

/**
 * Final CTA band (blueprint §3.1 S11) — navy, both locked primary CTAs.
 * Ends every core page; the footer below it is also navy, so no divider
 * is needed after this band.
 */
export function CtaBand({
  title = "Ready for a pool you don't have to think about?",
  sub,
  commercial = false,
}: {
  title?: string;
  sub?: string;
  /** /services/commercial-pool-service/ only — switches the quote label */
  commercial?: boolean;
}) {
  // TODO-CONFIRM same-day callback — wording sources from data/business.ts.
  const subline =
    sub ?? `Tell us about your pool. A Valley local ${business.callbackPromise}.`;

  return (
    <Section variant="navy" className="relative overflow-hidden">
      <Bubbles placement="top-right" className="size-28 sm:size-40" />
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="font-display text-display">{title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-white/85">{subline}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact/" size="lg">
            {commercial ? cta.quoteCommercial : cta.quote}
          </Button>
          <Button variant="secondary" size="lg" href={business.phone.href}>
            <PhoneIcon className="size-5" />
            {cta.call}
          </Button>
        </div>
      </div>
    </Section>
  );
}
