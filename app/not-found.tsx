import { business, cta } from "@/data/business";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FalconEmptyPool } from "@/components/decor/FalconEmptyPool";

// 404 copy per blueprint §4.8 moment of delight #1 — one of the mascot's
// three permitted placements sitewide.
export default function NotFound() {
  return (
    <Section variant="foam" className="text-center" containerClassName="max-w-2xl">
      <FalconEmptyPool className="mx-auto h-auto w-64 sm:w-80" />
      <h1 className="mt-6 text-display-lg">This page took a dive.</h1>
      <p className="mt-4 text-lg">
        The rest of the site is right where we left it.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button variant="primary" href="/contact/">
          {cta.quote}
        </Button>
        <Button variant="tertiary" href="/">
          Back to home
        </Button>
      </div>
      <p className="mt-10">
        Or call us:{" "}
        <a
          href={business.phone.href}
          className="font-bold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-4 hover:text-falcon-navy"
        >
          {business.phone.display}
        </a>
      </p>
    </Section>
  );
}
