import Link from "next/link";
import { PostDate } from "@/components/blog/PostDate";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cta } from "@/data/business";
import { getCategory, postPath, type BlogPost } from "@/data/blog";

/** Small category tag shared by the index cards and the featured slot. */
export function CategoryChip({ slug }: { slug: BlogPost["category"] }) {
  return (
    <span className="rounded-full bg-pool-foam px-3 py-1 text-xs font-bold text-valley-deep">
      {getCategory(slug)?.name ?? slug}
    </span>
  );
}

/**
 * Blog post card — same wet-sheen card language as the homepage S10 blog
 * teasers and the service cards: whole card is the link (stretched via
 * after:inset-0), locked "Learn More" tail rendered as a span.
 */
export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="card-sheen group relative flex flex-col rounded-wave bg-white p-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-valley-deep">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <CategoryChip slug={post.category} />
        <PostDate
          iso={post.datePublished}
          className="text-xs font-semibold text-charcoal/70"
        />
      </div>
      <h3 className="mt-3 font-display text-display-sm text-falcon-navy">
        <Link
          href={postPath(post)}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 grow leading-relaxed text-charcoal/80">
        {post.excerpt}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 group-hover:text-falcon-navy">
        {cta.learnMore}
        <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
