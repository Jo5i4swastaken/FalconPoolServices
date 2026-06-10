import { InlineLinks } from "@/components/blog/InlineLinks";
import type { PostBlock, PostSection } from "@/data/blog";

/**
 * Article body renderer for data/blog.ts PostSections: optional H2 per
 * section (the lead section omits it and reads straight off the H1), then
 * `p` / `ul` / `ol` blocks. H2s match the SectionHeading scale
 * (font-display text-display) without the dive-arc — one arc per band is
 * the §4.2 rhythm; an article full of arcs would read as decoration.
 */

const bodyText = "text-lg leading-relaxed text-charcoal/85";

function Block({ block }: { block: PostBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <p className={`mt-5 ${bodyText}`}>
          <InlineLinks text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className={`mt-5 list-disc space-y-2 pl-6 marker:text-valley-blue ${bodyText}`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className={`mt-5 list-decimal space-y-2 pl-6 marker:font-bold marker:text-valley-blue ${bodyText}`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
  }
}

export function PostBody({ sections }: { sections: PostSection[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      {sections.map((section, i) => (
        <section key={section.heading ?? `lead-${i}`} className={i > 0 ? "mt-12" : ""}>
          {section.heading && (
            <h2 className="font-display text-display text-falcon-navy">
              {section.heading}
            </h2>
          )}
          {section.blocks.map((block, j) => (
            <Block key={j} block={block} />
          ))}
        </section>
      ))}
    </div>
  );
}
