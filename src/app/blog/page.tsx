import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Essays and notes on design, engineering and craft by Elias Caelum — quieter interfaces, design engineering, typography, motion and the work behind the work.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Journal — Elias Caelum",
    description:
      "Notes on design, engineering and making things well. Written occasionally, edited properly.",
    url: "/blog",
    type: "website",
    images: [ogImage],
  },
};

export default function BlogPage() {
  return (
    <>
      <ToastViewport />
      <PageHero
        eyebrow="Journal / Notes"
        title={
          <>
            Notes on making
            <br /> <em className="italic">things well.</em>
          </>
        }
        intro="Occasional essays on design, engineering and the decisions that never make the case study. No growth advice, no listicles — just things I’ve found worth thinking through properly."
        breadcrumb={[{ label: "Journal" }]}
        meta={[
          { label: "Essays", value: "6 published" },
          { label: "Topics", value: "Design, engineering, craft" },
          { label: "Cadence", value: "When there is something to say" },
          { label: "Written by", value: "Elias Caelum" },
        ]}
      />

      <BlogExplorer />

      <section className="border-y border-line bg-surface/40">
        <div className="shell section-pad-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">
                <span className="dot" />
                The occasional letter
              </p>
              <h2 className="mt-5 text-heading">
                New notes,
                <br /> <em className="italic">delivered.</em>
              </h2>
              <p className="mt-4 max-w-[30rem] text-sm leading-relaxed text-ink-soft">
                One email every month or two, with a new essay and a few things
                worth looking at. Unsubscribe whenever. No growth sequences.
              </p>
            </Reveal>
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <NewsletterForm />
                <p className="mt-4 flex items-center gap-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted">
                  Prefer RSS?
                  <Link
                    href="/rss.xml"
                    className="inline-flex items-center gap-1 underline decoration-line underline-offset-2 hover:text-ink"
                  >
                    Follow the feed
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </Link>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="From reading to making"
        title="Have something worth writing about?"
        description="The best projects tend to produce the best notes. If you’re making something considered, I’d like to hear about it."
      />
    </>
  );
}
