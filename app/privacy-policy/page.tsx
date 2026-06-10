import { pageMetadata } from "@/lib/seo";
import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Falcon Pool Services.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return <PagePlaceholder title="Privacy Policy" phase="Phase 3" />;
}
