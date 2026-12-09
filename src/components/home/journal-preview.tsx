import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/data/posts";
import { PostCard } from "@/components/cards/post-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function JournalPreview() {
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const latest = posts.filter((post) => post.slug !== featured.slug).slice(0, 3);

  return (
    <section className="section-pad">
      <div className="shell">
        <SectionHeading
          index="07"
          eyebrow="From the journal"
          title={
            <>
              Notes on making
              <br /> <em className="italic">things well.</em>
            </>
          }
          description="Occasional essays on design, engineering and the decisions that never make the case study. No growth hacks, no hot takes."
          action={{ label: "Read the journal", href: "/blog" }}
        />

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <PostCard post={featured} index={0} variant="featured" />
          </Reveal>
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="label-text">Latest notes</p>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-1.5 text-[0.72rem] text-muted transition-colors hover:text-ink"
                >
                  All {posts.length}
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </Reveal>
            {latest.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <PostCard post={post} variant="compact" />
              </Reveal>
            ))}
            <Reveal delay={0.18}>
              <div className="mt-8 rounded-[0.35rem] border border-line bg-surface/60 p-5">
                <p className="font-display text-[1.3rem] font-medium leading-tight tracking-[-0.04em]">
                  A letter, every month or two.
                </p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                  New essays, work in progress and the occasional good link.
                  Written by a person, not a content calendar.
                </p>
                <Link
                  href="/contact#newsletter"
                  className="mt-4 inline-flex items-center gap-2 text-[0.8rem] font-medium underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                >
                  Join the list
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
