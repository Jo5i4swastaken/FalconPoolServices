import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { services, getService } from "@/data/services";
import { business } from "@/data/business";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const data = getService(service);
  if (!data) return {};
  return pageMetadata({
    title: `${data.name} in the Rio Grande Valley, TX`,
    description: `${data.blurb} Call ${business.phone.display} for a free quote.`,
    path: `/services/${data.slug}/`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const data = getService(service);
  if (!data) notFound();
  return (
    <PagePlaceholder title={data.name} phase="Phase 3">
      <p className="mt-4">{data.blurb}</p>
    </PagePlaceholder>
  );
}
