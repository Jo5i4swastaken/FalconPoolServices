import { Container } from "@/components/ui/Container";

/**
 * Page band with the blueprint background rotation (§4.3): pages alternate
 * white / Pool Foam, with Sand White for warm pages (about, blog) and
 * Falcon Navy for CTA/footer-adjacent bands.
 *
 * `data-variant` is the seam for the Whimsy phase — wave dividers hook onto
 * variant boundaries; don't add divider markup here.
 */
export type SectionVariant = "white" | "foam" | "sand" | "navy";

const variantClasses: Record<SectionVariant, string> = {
  white: "bg-white",
  foam: "bg-pool-foam",
  sand: "bg-sand-white",
  navy:
    "bg-falcon-navy text-white [&_:is(h1,h2,h3,h4)]:text-white [&_:focus-visible]:outline-splash-aqua",
};

export function Section({
  variant = "white",
  id,
  className,
  containerClassName,
  children,
}: {
  variant?: SectionVariant;
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-variant={variant}
      className={`${variantClasses[variant]} py-14 sm:py-20 ${className ?? ""}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
