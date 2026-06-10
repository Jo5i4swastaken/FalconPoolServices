import { Container } from "@/components/ui/Container";

/**
 * Temporary placeholder body for routes whose real content ships in later
 * phases (3: core/service pages, 4: locations, 5: blog). Keeps navigation
 * working during Phase 2. Replace per research/site-blueprint.md §3.
 */
export function PagePlaceholder({
  title,
  phase,
  children,
}: {
  title: string;
  /** Which phase builds this page's real content */
  phase: string;
  children?: React.ReactNode;
}) {
  return (
    <Container className="py-16 sm:py-20">
      <h1 className="text-display-lg">{title}</h1>
      <p className="mt-4 text-charcoal/70">
        Placeholder page — real content ships in {phase}.
      </p>
      {children}
    </Container>
  );
}
