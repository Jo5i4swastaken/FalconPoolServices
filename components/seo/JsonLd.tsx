/**
 * Inline JSON-LD script tag (research/seo-playbook.md §5). Server component —
 * the object is stringified once at build time, so every page ships static
 * structured data. Builders live in lib/jsonld.ts; pages render one <JsonLd>
 * per node (multiple script tags per page are valid and easier to validate
 * individually in Rich Results Test).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so the inline script can never be broken out of.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
