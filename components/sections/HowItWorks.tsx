import { DropletStep } from "@/components/decor/DropletStep";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { business, cta } from "@/data/business";

/**
 * Universal 3-step "what happens next" module (blueprint §3.2.4) — repeated
 * on the services hub and every service page. Step 2's callback promise is
 * TODO-CONFIRM and sources from data/business.ts.
 */
const telLink = (
  <a
    href={business.phone.href}
    className="font-semibold whitespace-nowrap text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy"
  >
    {business.phone.display}
  </a>
);

export function HowItWorks({
  heading = "How it works",
  showCta = true,
  commercial = false,
}: {
  heading?: string;
  showCta?: boolean;
  commercial?: boolean;
}) {
  const steps: { title: string; body: React.ReactNode }[] = [
    {
      title: "Tell us about your pool.",
      body: <>A two-minute form — or call {telLink} and describe what&rsquo;s going on.</>,
    },
    {
      title: "A Valley local calls you back.",
      // TODO-CONFIRM same-day callback (business.callbackPromise)
      body: <>A local tech {business.callbackPromise} — not a national call center.</>,
    },
    {
      title: "We get you scheduled.",
      body: <>You&rsquo;ll know who&rsquo;s coming and when.</>,
    },
  ];

  return (
    <div>
      <SectionHeading title={heading} center />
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
            <p className="mt-2 leading-relaxed text-charcoal/80">{step.body}</p>
          </li>
        ))}
      </ol>
      {showCta && (
        <div className="mt-10 text-center">
          <Button href="/contact/">
            {commercial ? cta.quoteCommercial : cta.quote}
          </Button>
        </div>
      )}
    </div>
  );
}
