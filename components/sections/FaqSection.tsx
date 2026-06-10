import { SectionHeading } from "@/components/sections/SectionHeading";
import type { FaqItem } from "@/data/serviceContent";

/**
 * Visible Q&A list (blueprint §3.3 #5) — answers render in full, no
 * accordion, so the copy is crawlable as-is. Phase 5 adds the FAQPage
 * JSON-LD from the same FaqItem data; keep questions/answers plain text.
 */
export function FaqSection({
  faqs,
  heading = "Frequently asked questions",
}: {
  faqs: FaqItem[];
  heading?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading title={heading} />
      <dl className="mt-8 space-y-5">
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-wave bg-white p-6 shadow-card">
            <dt className="font-display text-lg font-bold text-falcon-navy">
              {faq.q}
            </dt>
            <dd className="mt-2 leading-relaxed text-charcoal/80">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
