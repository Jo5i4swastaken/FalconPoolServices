import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Bubbles } from "@/components/decor/Bubbles";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import { PostDate } from "@/components/blog/PostDate";
import {
  blogAuthor,
  getCategory,
  getPost,
  getPostBySlug,
  postPath,
  sortedPosts,
  type BlogPost,
} from "@/data/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return sortedPosts().map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.metaDescription,
    path: postPath(post),
    // og:type article + timestamps (playbook §9 OG checklist)
    article: {
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
    },
  });
}

/**
 * Blog post template (playbook §8 anatomy): breadcrumb → H1 + byline →
 * article body (inline service/location links) → FAQ block → related
 * posts → final CTA band. Fewer bands than a service page on purpose — a
 * long article reads best as one unbroken white column.
 *
 * getPost matches category AND slug, so a real slug under the wrong
 * category 404s instead of duplicating content at two URLs.
 */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) notFound();

  const categoryName = getCategory(post.category)?.name ?? post.category;
  // Defensive resolve — a renamed sibling slug must never break the build.
  const related = post.related
    .map((s) => getPostBySlug(s))
    .filter((p): p is BlogPost => Boolean(p));

  return (
    <>
      {/* BlogPosting (§5.6) + BreadcrumbList (§5.4) + FAQPage (§5.5 —
          FaqSection renders the same Q&As visibly below) */}
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          { name: categoryName, path: "/blog/" },
          { name: post.title },
        ])}
      />
      <JsonLd data={faqJsonLd(post.faqs)} />

      <Section variant="foam" className="relative overflow-hidden">
        <Bubbles placement="top-right" className="size-28 sm:size-44" />
        <div className="relative max-w-3xl">
          {/* Visible breadcrumb — same pattern as the city pages. The
              category crumb points at /blog/ (no archive pages exist —
              thin-archive rule, playbook §9). */}
          <nav aria-label="Breadcrumb" className="text-sm text-charcoal/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-falcon-navy">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog/" className="hover:text-falcon-navy">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog/" className="hover:text-falcon-navy">
                  {categoryName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-falcon-navy">
                {post.title}
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-display-lg text-falcon-navy sm:text-display-xl">
            {post.title}
          </h1>
          {/* Byline — team author until a named human is confirmed
              (E-E-A-T, playbook §5.6; never invent a person). */}
          <p className="mt-4 text-sm font-semibold text-charcoal/70">
            By {blogAuthor.name}
            <span aria-hidden="true"> · </span>
            <PostDate iso={post.datePublished} />
          </p>
        </div>
      </Section>
      <WaveDivider hero crest="left" from="foam" to="white" />

      <Section variant="white">
        <PostBody sections={post.sections} />
      </Section>
      <WaveDivider crest="right" from="white" to="foam" />

      <Section variant="foam">
        <FaqSection faqs={post.faqs} />
      </Section>

      {related.length > 0 ? (
        <>
          <WaveDivider crest="left" from="foam" to="white" />
          <Section variant="white">
            <SectionHeading title="Keep reading" center className="mb-10" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </Section>
          <WaveDivider crest="right" from="white" to="navy" />
        </>
      ) : (
        <WaveDivider crest="left" from="foam" to="navy" />
      )}

      <CtaBand />
    </>
  );
}
