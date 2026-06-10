import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata = pageMetadata({
  title: "Pool Care Tips for the Rio Grande Valley",
  description:
    "Pool maintenance, water quality, and storm-season guidance for Rio Grande Valley pool owners.",
  path: "/blog/",
});

export default function BlogPage() {
  return <PagePlaceholder title="Pool Care Blog" phase="Phase 5" />;
}
