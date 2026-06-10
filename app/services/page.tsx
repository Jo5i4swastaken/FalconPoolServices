import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { services } from "@/data/services";
import { business } from "@/data/business";

export const metadata = pageMetadata({
  title: `Pool Services in ${business.locationCities.join(", ").replace(/, ([^,]*)$/, " & $1")}, TX`,
  description: `Pool cleaning, repairs, green pool recovery, and more across the Rio Grande Valley. Call ${business.phone.display}.`,
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <PagePlaceholder title="Pool Services" phase="Phase 3">
      <ul className="mt-8 space-y-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}/`} className="text-valley-blue underline">
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </PagePlaceholder>
  );
}
