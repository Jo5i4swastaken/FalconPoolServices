import Link from "next/link";
import { CategoryChip } from "@/components/blog/PostCard";
import { PostDate } from "@/components/blog/PostDate";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cta } from "@/data/business";
import { postPath, type BlogPost } from "@/data/blog";

/**
 * Blog index featured slot (blueprint §3.15.2) — one post, one large card.
 * Same card language as PostCard, scaled up; "Featured" badge stays navy
 * (sunset tones are reserved for CTAs/sparse accents, §4.1, and coral
 * text fails AA at this size).
 */
export function FeaturedPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="card-sheen group relative rounded-wave bg-white p-7 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-valley-deep sm:p-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="rounded-full bg-falcon-navy px-3 py-1 text-xs font-bold text-white">
          Featured
        </span>
        <CategoryChip slug={post.category} />
        <PostDate
          iso={post.datePublished}
          className="text-xs font-semibold text-charcoal/70"
        />
      </div>
      <h2 className="mt-4 max-w-3xl font-display text-display text-falcon-navy sm:text-display-lg">
        <Link
          href={postPath(post)}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {post.title}
        </Link>
      </h2>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-charcoal/80">
        {post.excerpt}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 group-hover:text-falcon-navy">
        {cta.learnMore}
        <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
