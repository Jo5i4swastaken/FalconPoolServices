"use client";

import { useState } from "react";
import { PostCard } from "@/components/blog/PostCard";
import {
  blogCategories,
  type BlogPost,
  type CategorySlug,
} from "@/data/blog";

type Filter = CategorySlug | "all";

/**
 * Blog index card grid with in-place category filtering (blueprint §3.15.3).
 * Client-side state only — no URL params, no archive pages (thin-archive
 * rule, playbook §9) — so it stays static-export friendly. Chips are real
 * buttons with aria-pressed; the result region is aria-live so screen
 * readers hear the count change.
 */
export function FilterablePostGrid({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? posts : posts.filter((p) => p.category === filter);

  const chips: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    ...blogCategories.map((c) => ({ value: c.slug as Filter, label: c.name })),
  ];

  return (
    <div>
      <div
        role="group"
        aria-label="Filter posts by topic"
        className="flex flex-wrap justify-center gap-2.5"
      >
        {chips.map((chip) => {
          const active = filter === chip.value;
          return (
            <button
              key={chip.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(chip.value)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 ease-water ${
                active
                  ? "bg-falcon-navy text-white shadow-card"
                  : "bg-white text-falcon-navy shadow-card hover:bg-splash-aqua/20"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-10">
        {visible.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="mx-auto max-w-xl text-center text-lg text-charcoal/75">
            Nothing under this topic yet — more posts are in the works. Try
            &ldquo;All&rdquo; in the meantime.
          </p>
        )}
      </div>
    </div>
  );
}
