import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import {
  formatPostDate,
  getPost,
  getRelatedPosts,
  posts,
} from "@/data/posts";
import { absoluteUrl, headingId } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { ShareButtons } from "@/components/blog/share-buttons";
import { PostCard } from "@/components/cards/post-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { ContactCta } from "@/components/sections/contact-cta";
import { ResponsiveImage } from "@/components/ui/responsive-image";

type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Note not found" };

  return {
    title: post.title,
    description: post.seoDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.seoDescription,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: `${post.date}T09:00:00Z`,
      authors: ["Elias Caelum"],
      section: post.category,
      tags: [post.category, "Design", "Engineering"],
      images: [
        {
          url: post.image.src,
          width: 1600,
          height: 1000,
          alt: post.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.seoDescription,
      images: [post.image.src],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 2);
  const toc = post.content
    .map((block, index) =>
      block.type === "heading"
        ? { text: block.text, id: headingId(block.text, index) }
        : null,
    )
    .filter((item): item is { text: string; id: string } => Boolean(item));

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    datePublished: `${post.date}T09:00:00Z`,
    dateModified: `${post.date}T09:00:00Z`,
    author: {
      "@type": "Person",
      name: "Elias Caelum",
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Person",
      name: "Elias Caelum",
      url: absoluteUrl("/"),
    },
    image: absoluteUrl(post.image.src),
    url: absoluteUrl(`/blog/${post.slug}`),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    articleSection: post.category,
    inLanguage: "en-GB",
    wordCount: post.content
      .map((block) => ("text" in block ? block.text : ""))
      .join(" ")
      .split(/\s+/).length,
  };

  return (
    <article>
      <ToastViewport />
      <header className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-accent/[0.06] blur-[80px]"
        />
        <div className="shell relative">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                <li>
                  <Link href="/" className="transition-colors hover:text-ink">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                  <Link href="/blog" className="transition-colors hover:text-ink">
                    Journal
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                  <span className="text-ink-soft">{post.category}</span>
                </li>
              </ol>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Reveal delay={0.05}>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/blog/category/${post.category.toLowerCase()}`}
                    className="chip transition-colors hover:border-accent hover:text-accent"
                  >
                    {post.category}
                  </Link>
                  <time
                    dateTime={post.date}
                    className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
                  >
                    {formatPostDate(post.date)}
                  </time>
                  <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                    {post.readingTime}
                  </span>
                </div>
                <h1 className="mt-5 max-w-[58rem] text-[clamp(2.6rem,6vw,5.8rem)] font-display font-semibold leading-[0.94] tracking-[-0.055em]">
                  {post.title}
                </h1>
                <p className="lead mt-6 max-w-[46rem]">{post.excerpt}</p>
              </Reveal>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-full">
                <ResponsiveImage
                  src="/images/portrait.jpg"
                  alt="Elias Caelum"
                  widths={[400]}
                  fallbackWidth={400}
                  sizes="36px"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-[0.78rem] font-medium">Elias Caelum</p>
                <p className="text-[0.65rem] text-muted">
                  Design engineer & writer of occasional things
                </p>
              </div>
            </div>
            <ShareButtons title={post.title} />
          </div>
        </div>

        <div className="shell mt-10">
          <Reveal delay={0.06}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] border border-line bg-[#d9ddd5] sm:aspect-[16/7]">
              <ResponsiveImage
                src={post.image.src}
                alt={post.image.alt}
                priority
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/45 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-4 rounded-[0.2rem] border border-white/25 bg-black/25 px-2.5 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/80 backdrop-blur-md">
                {post.category} / Journal
              </span>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="section-pad">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                {toc.length > 0 ? (
                  <>
                    <p className="label-text hidden lg:block">On this page</p>
                    <nav aria-label="Table of contents" className="mt-4 hidden lg:block">
                      <ol className="space-y-2.5 border-l border-line">
                        {toc.map((item, index) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="group flex items-start gap-3 border-l border-transparent pl-3 text-[0.75rem] leading-snug text-muted transition-colors hover:border-accent hover:text-ink"
                            >
                              <span className="font-mono text-[0.55rem] text-muted/70">
                                0{index + 1}
                              </span>
                              {item.text}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>
                    <details className="group mb-8 rounded-[0.35rem] border border-line p-4 lg:hidden">
                      <summary className="cursor-pointer list-none text-[0.78rem] font-medium">
                        On this page
                        <span className="float-right text-muted transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <ol className="mt-4 space-y-2">
                        {toc.map((item, index) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="flex items-start gap-2 text-[0.78rem] leading-snug text-muted"
                            >
                              <span className="font-mono text-[0.55rem]">
                                0{index + 1}
                              </span>
                              {item.text}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </details>
                  </>
                ) : null}

                <div className="hidden border-t border-line pt-5 lg:block">
                  <p className="text-[0.8rem] font-medium">Enjoyed this note?</p>
                  <p className="mt-1.5 text-[0.75rem] leading-relaxed text-muted">
                    New essays arrive in the occasional letter. No noise.
                  </p>
                  <div className="mt-3">
                    <NewsletterForm compact />
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="prose-editorial max-w-[44rem]">
                {post.content.map((block, index) => {
                  if (block.type === "paragraph") {
                    return <p key={index}>{block.text}</p>;
                  }
                  if (block.type === "heading") {
                    return (
                      <h2 key={index} id={headingId(block.text, index)}>
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "quote") {
                    return <blockquote key={index}>{block.text}</blockquote>;
                  }
                  if (block.type === "list") {
                    return (
                      <ul key={index}>
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <div
                      key={index}
                      className="my-10 rounded-[0.35rem] border border-line bg-surface/60 p-6"
                    >
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-accent">
                        {block.title}
                      </p>
                      <p className="!mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                        {block.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                <div className="flex flex-wrap gap-1.5">
                  <span className="chip">{post.category}</span>
                  <span className="chip">Design engineering</span>
                  <span className="chip">Craft</span>
                </div>
                <ShareButtons title={post.title} />
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[0.35rem] border border-line bg-surface/50 p-5">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <ResponsiveImage
                      src="/images/portrait.jpg"
                      alt="Elias Caelum"
                      widths={[400]}
                      fallbackWidth={400}
                      sizes="48px"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[0.85rem] font-medium">Written by Elias Caelum</p>
                    <p className="mt-0.5 max-w-[28rem] text-[0.75rem] leading-relaxed text-muted">
                      Independent design engineer in Lisbon. I write about the
                      decisions behind the work, and the parts that never make
                      the case study.
                    </p>
                  </div>
                </div>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-[0.75rem] font-medium"
                >
                  <span className="link-line">More about me</span>
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 text-[0.78rem] text-muted transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  All notes
                </Link>
                <Link
                  href={`/blog/category/${post.category.toLowerCase()}`}
                  className="text-[0.78rem] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                >
                  More in {post.category}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/35">
        <div className="shell section-pad">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" />
                Keep reading
              </p>
              <h2 className="mt-4 text-heading-sm">Nearby notes.</h2>
            </Reveal>
            <Link href="/blog" className="group inline-flex items-center gap-2 text-sm font-medium">
              <span className="link-line">All essays</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
            {related.map((relatedPost, index) => (
              <Reveal key={relatedPost.slug} delay={index * 0.06}>
                <PostCard
                  post={relatedPost}
                  index={posts.findIndex((item) => item.slug === relatedPost.slug)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="From the page to the practice"
        title="Reading is good. Making is better."
        description="If these notes resonate with how you want to work, tell me what you’re building. I reply to every genuine enquiry."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </article>
  );
}
