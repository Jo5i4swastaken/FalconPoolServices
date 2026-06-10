import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { business, cta } from "@/data/business";

export const metadata = pageMetadata({
  title: `Contact ${business.name}`,
  description: `Request a free quote or call ${business.phone.display} — pool service across the Rio Grande Valley.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <PagePlaceholder title="Contact Us" phase="Phase 3">
      <a href={business.phone.href} className="mt-6 inline-block font-semibold text-valley-blue">
        {cta.call}
      </a>
    </PagePlaceholder>
  );
}
