import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { locations, getLocation } from "@/data/locations";
import { business } from "@/data/business";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = getLocation(city);
  if (!data) return {};
  return pageMetadata({
    title: `Pool Service in ${data.city}, ${data.state}`,
    description: `${data.blurb} Call ${business.phone.display} for a free quote.`,
    path: `/locations/${data.slug}/`,
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = getLocation(city);
  if (!data) notFound();
  return (
    <PagePlaceholder title={`Pool Service in ${data.city}, ${data.state}`} phase="Phase 4">
      <p className="mt-4">{data.blurb}</p>
    </PagePlaceholder>
  );
}
