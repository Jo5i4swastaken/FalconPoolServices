import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { business } from "@/data/business";

export const metadata = pageMetadata({
  title: "The Falcon Clear-Water Guarantee",
  description: `Our named service guarantee for Rio Grande Valley pool owners. Call ${business.phone.display}.`,
  path: "/guarantee/",
});

export default function GuaranteePage() {
  // TODO-CONFIRM: guarantee terms gate this entire page (blueprint §3.12)
  return (
    <PagePlaceholder title="The Falcon Clear-Water Guarantee" phase="Phase 3" />
  );
}
