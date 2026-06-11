import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { plans, planFootnote } from "@/data/plans";
import { business, cta } from "@/data/business";

/**
 * GLIDE / SOAR / APEX plan modules (blueprint §3.1 S5 + §3.4).
 * Quote-only fallback: no prices render anywhere until the CTO confirms the
 * rate card (data/plans.ts) — cards CTA to the quote form instead.
 */

function PopularBadge() {
  // navy, not coral, behind 12px text: white-on-coral is 3.26:1, under the
  // 4.5:1 AA minimum — the card's coral outline keeps the accent.
  return (
    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-falcon-navy px-3 py-0.5 text-xs font-bold tracking-wide text-white uppercase">
      Most popular
    </span>
  );
}

/** Compact 3-tier teaser (homepage S5, services hub) — links to the money page. */
export function PlansTeaser() {
  return (
    <div>
      <div className="grid gap-6 pt-3 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.slug}
            className={`relative flex flex-col rounded-wave bg-white p-6 shadow-card ${
              plan.popular ? "outline-2 outline-sunset-coral" : ""
            }`}
          >
            {plan.popular && <PopularBadge />}
            <h3 className="font-display text-display-sm text-falcon-navy uppercase tracking-wide">
              {plan.name}
            </h3>
            <p className="mt-1 font-semibold text-valley-deep">
              {plan.tagline}
            </p>
            <p className="mt-3 grow leading-relaxed text-charcoal/80">
              {plan.summary}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Button variant="tertiary" href="/services/pool-cleaning/">
          {cta.plans}
        </Button>
      </div>
    </div>
  );
}

/** Full comparison for /services/pool-cleaning/ ("What's included", §3.4). */
export function PlanComparison() {
  return (
    <div>
      <div className="grid gap-6 pt-3 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.slug}
            className={`relative flex flex-col rounded-wave bg-white p-6 shadow-card ${
              plan.popular ? "outline-2 outline-sunset-coral" : ""
            }`}
          >
            {plan.popular && <PopularBadge />}
            <h3 className="font-display text-display-sm text-falcon-navy uppercase tracking-wide">
              {plan.name}
            </h3>
            <p className="mt-1 font-semibold text-valley-deep">
              {plan.tagline}
            </p>
            {plan.buildsOn && (
              <p className="mt-4 text-sm font-bold text-charcoal/70">
                {plan.buildsOn}
              </p>
            )}
            <ul className="mt-3 grow space-y-2">
              {plan.includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-valley-blue" />
                  <span className="leading-snug text-charcoal/85">{item}</span>
                </li>
              ))}
            </ul>
            <Button
              href="/contact/"
              variant={plan.popular ? "primary" : "secondary"}
              className="mt-6"
            >
              {cta.quote}
            </Button>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-2xl text-center text-charcoal/75">
        {/* TODO-CONFIRM rate card — quote-only footnote until confirmed */}
        <p>{planFootnote}</p>
        {/* TODO-CONFIRM guarantee terms (§3.12) */}
        <p className="mt-2">
          Every plan comes with{" "}
          <Link
            href="/guarantee/"
            className="font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
          >
            {business.guarantee.name}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
