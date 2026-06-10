import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { business } from "@/data/business";

export const metadata = pageMetadata({
  title: `About ${business.name}`,
  description: `A local Rio Grande Valley pool service team. Call ${business.phone.display}.`,
  path: "/about/",
});

export default function AboutPage() {
  return <PagePlaceholder title={`About ${business.name}`} phase="Phase 3" />;
}
