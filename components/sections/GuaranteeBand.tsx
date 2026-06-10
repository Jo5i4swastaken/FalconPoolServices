import { Button } from "@/components/ui/Button";
import { DiveArc } from "@/components/decor/DiveArc";
import { ShieldDropletIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";

/**
 * Guarantee reassurance band (blueprint §3.1 S6) — homepage + services hub.
 * TODO-CONFIRM: the guarantee promise/terms are unconfirmed (gated open item
 * #3); the "no contracts" claim from the blueprint draft is omitted. Wording
 * sources from data/business.ts.
 */
export function GuaranteeBand() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <ShieldDropletIcon className="mx-auto size-12 text-valley-blue" />
      <h2 className="mt-4 font-display text-display text-falcon-navy">
        {business.guarantee.name}
      </h2>
      <DiveArc className="mx-auto mt-3 h-4 w-auto text-splash-aqua" />
      <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
        {business.guarantee.promise} No fine-print runaround — the terms are
        short enough to actually read.
      </p>
      <Button variant="tertiary" href="/guarantee/" className="mt-6">
        {cta.learnMore}
      </Button>
    </div>
  );
}
