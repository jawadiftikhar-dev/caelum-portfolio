import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/cards/post-card";
import { getPostsByCategory, postCategories, posts } from "@/data/posts";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

function resolveCategory(slug: string) {
  return postCategories.find(
    (category) => category.toLowerCase() === slug.toLowerCase(),
  );
}

export function generateStaticParams() {
  return postCategories.map((category) => ({
    category: category.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const resolved = resolveCategory(category);
  if (!resolved) return { title: "Category not found" };

  return {
    title: `${resolved} notes`,
    description: `Essays and notes about ${resolved.toLowerCase()} by design engineer Elias Caelum.`,
    alternates: { canonical: `/blog/category/${resolved.toLowerCase()}` },
    openGraph: {
      title: `${resolved} notes — Elias Caelum`,
      description: `Essays and notes about ${resolved.toLowerCase()}.`,
      url: `/blog/category/${resolved.toLowerCase()}`,
      images: [ogImage],
    },
  };
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const resolved = resolveCategory(category);
  if (!resolved) notFound();

  const categoryPosts = getPostsByCategory(resolved);

  return (
    <>
      <PageHero
        eyebrow={`Journal / ${resolved}`}
        title={
          <>
            Notes on{" "}
            <em className="italic">{resolved.toLowerCase()}.</em>
          </>
        }
        intro={`${categoryPosts.length} ${
          categoryPosts.length === 1 ? "essay" : "essays"
        } in this corner of the journal — written slowly, edited properly.`}
        breadcrumb={[
          { label: "Journal", href: "/blog" },
          { label: resolved },
        ]}
        meta={[
          { label: "Category", value: resolved },
          { label: "Essays", value: String(categoryPosts.length) },
          { label: "Writer", value: "Elias Caelum" },
          { label: "Archive", value: `${posts.length} notes total` },
        ]}
      />

      <section className="border-y border-line bg-surface/30">
        <div className="shell flex flex-wrap gap-1.5 py-4">
          <Link
            href="/blog"
            className="rounded-[0.25rem] border border-line px-3.5 py-2 text-[0.72rem] text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
          >
            All notes
          </Link>
          {postCategories.map((item) => (
            <Link
              key={item}
              href={`/blog/category/${item.toLowerCase()}`}
              aria-current={item === resolved ? "page" : undefined}
              className={
                item === resolved
                  ? "rounded-[0.25rem] border border-ink bg-ink px-3.5 py-2 text-[0.72rem] text-paper"
                  : "rounded-[0.25rem] border border-line px-3.5 py-2 text-[0.72rem] text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
              }
            >
              {item}
            </Link>
          ))}
        </div>
      </section>

      <section className="shell section-pad-sm">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {categoryPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05}>
              <PostCard post={post} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta
        eyebrow="Back to the work"
        title="Ideas are better when they ship."
        description="If something you read here connects to a problem you’re facing, tell me about it. The conversation is usually the useful part."
      />
    </>
  );
}
