import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${business.name} handles the information you share when requesting a quote or contacting us — what we collect, how it's used, and how to reach us.`,
  path: "/privacy-policy/",
});

const bodyText = "mt-3 text-lg leading-relaxed text-charcoal/85";
const heading = "mt-10 font-display text-display-sm text-falcon-navy";
const link =
  "font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy";

/**
 * Standard small-business privacy policy per blueprint §3.18 — tone dial 1,
 * no playfulness. TODO-CONFIRM with legal review before launch. Contact
 * routes through the confirmed phone only (no email/address confirmed —
 * Placeholder Policy, findings.md).
 */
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
      <Container className="max-w-3xl py-16 sm:py-20">
        <h1 className="font-display text-display-lg text-falcon-navy">
          Privacy Policy
        </h1>
        {/* TODO-CONFIRM: effective date on legal sign-off */}
        <p className="mt-4 text-charcoal/70">
          This policy describes how {business.name} handles information you
          share with us. It applies to this website and to quote requests made
          by phone.
        </p>

        <h2 className={heading}>Information we collect</h2>
        <p className={bodyText}>
          When you request a quote or contact us, we collect only what you
          choose to share: your name, contact details, your pool&apos;s city,
          and anything you tell us about your pool. If you call{" "}
          <a href={business.phone.href} className={link}>
            {business.phone.display}
          </a>
          , standard call records apply.
        </p>

        <h2 className={heading}>How we use it</h2>
        <p className={bodyText}>
          We use your information to respond to your request, schedule and
          provide pool services, and follow up about work you asked about. We
          do not sell your personal information, and we do not share it with
          third parties except service providers who help us operate (for
          example, website hosting or form processing).
        </p>

        <h2 className={heading}>Cookies &amp; analytics</h2>
        <p className={bodyText}>
          This site may use basic analytics to understand which pages are
          useful. Analytics data is aggregated and does not identify you
          personally.
          {/* TODO-CONFIRM: name the analytics tool (e.g. GA4) once installed
              (playbook §9 Measurement) and revisit this section. */}
        </p>

        <h2 className={heading}>Retention &amp; your choices</h2>
        <p className={bodyText}>
          We keep contact and job records only as long as needed for service
          and bookkeeping. You can ask us to correct or delete your contact
          information at any time.
        </p>

        <h2 className={heading}>Contact us</h2>
        <p className={bodyText}>
          Questions about this policy or your information? Call {business.name}{" "}
          at{" "}
          <a href={business.phone.href} className={link}>
            {business.phone.display}
          </a>
          .
        </p>
      </Container>
    </>
  );
}
