import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { business } from "@/data/business";

export const metadata = pageMetadata({
  title: "Pool Cleaning & Pool Service in the Rio Grande Valley, TX",
  description: `${business.name} keeps Rio Grande Valley pools clean, balanced, and swim-ready. Call ${business.phone.display} for a free quote.`,
  path: "/",
});

// Minimal decor showcase: Bubbles in the placeholder corner and a WaveDivider
// joining the white page into the navy footer. Phase 3 builds the real bands.
export default function HomePage() {
  return (
    <>
      <div className="relative overflow-hidden">
        <Bubbles placement="top-right" />
        <PagePlaceholder title="Falcon Pool Services" phase="Phase 3" />
      </div>
      <WaveDivider crest="left" from="white" to="navy" />
    </>
  );
}
