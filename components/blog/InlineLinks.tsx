import Link from "next/link";

/**
 * Tiny renderer for the post-body inline-link syntax (data/blog.ts):
 * `[link text](/services/pool-cleaning/)` inside `p` block text.
 *
 * Deliberately minimal and safe: only `[text](/root-relative-path)` is
 * recognized — internal links only (href must start with "/"), no nesting,
 * no other markdown. Anything that doesn't match renders as plain text.
 */
const INLINE_LINK = /\[([^\]]+)\]\((\/[^\s)]*)\)/g;

// Prose-link style shared with the existing pages (services hub, city pages).
const proseLink =
  "font-semibold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-falcon-navy";

export function InlineLinks({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_LINK)) {
    const [full, label, href] = match;
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(
      <Link key={`${href}-${match.index}`} href={href} className={proseLink}>
        {label}
      </Link>
    );
    cursor = match.index + full.length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));

  return <>{nodes}</>;
}
