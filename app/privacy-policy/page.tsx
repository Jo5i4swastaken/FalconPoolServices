import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Falcon Pool Services.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* BreadcrumbList (playbook §5.4) */}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy" },
        ])}
      />
      <PagePlaceholder title="Privacy Policy" phase="Phase 3" />
    </>
  );
}
