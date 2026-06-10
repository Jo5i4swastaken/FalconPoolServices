import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { locations } from "@/data/locations";
import { business } from "@/data/business";

export const metadata = pageMetadata({
  title: "Pool Service Locations in the Rio Grande Valley, TX",
  description: `Find ${business.name} near you — serving ${business.locationCities.join(", ")}, and the whole Rio Grande Valley. Call ${business.phone.display}.`,
  path: "/locations/",
});

export default function LocationsPage() {
  return (
    <PagePlaceholder title="Locations" phase="Phase 4">
      <ul className="mt-8 space-y-2">
        {locations.map((l) => (
          <li key={l.slug}>
            <Link href={`/locations/${l.slug}/`} className="text-valley-blue underline">
              {l.city}, {l.state}
            </Link>
          </li>
        ))}
      </ul>
    </PagePlaceholder>
  );
}
