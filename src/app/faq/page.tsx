import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircleQuestion } from "lucide-react";
import { faqs } from "@/data/faqs";
import { absoluteUrl } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about working with Elias Caelum: availability, process, timelines, investment, deliverables, ownership and ongoing support.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ — Elias Caelum",
    description:
      "Practical answers about process, timelines, investment and working together.",
    url: "/faq",
    images: [ogImage],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
  url: absoluteUrl("/faq"),
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Help / Frequently asked"
        title={
          <>
            Good questions,
            <br /> <em className="italic">straight answers.</em>
          </>
        }
        intro="The practical things people ask before we work together — about scope, process, money, ownership and what happens after launch. If yours isn’t here, ask it directly."
        breadcrumb={[{ label: "FAQ" }]}
        meta={[
          { label: "Questions", value: `${faqs.length} answered` },
          { label: "Categories", value: "4" },
          { label: "Response time", value: "Two working days" },
          { label: "Still curious", value: "Ask directly" },
        ]}
      />

      <section className="pb-8">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex items-start gap-4 rounded-[0.35rem] border border-line bg-surface/50 p-5">
                <MessageCircleQuestion
                  className="mt-0.5 h-5 w-5 flex-none text-accent"
                  strokeWidth={1.4}
                />
                <div>
                  <p className="text-[0.9rem] font-medium">
                    A question worth answering properly?
                  </p>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
                    No forms between us if you’d rather just write an email.
                    Genuine enquiries always get a reply.
                  </p>
                  <Link
                    href="/contact"
                    className="group mt-3 inline-flex items-center gap-2 text-[0.78rem] font-medium"
                  >
                    <span className="link-line">Ask me directly</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-7">
              <p className="max-w-[38rem] text-sm leading-[1.75] text-ink-soft">
                Working together should feel clear before it feels exciting. If
                something here does not match how you like to work, that is
                useful information for both of us — better found now than in
                week three.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqExplorer />

      <ContactCta
        eyebrow="Still curious"
        title="The best questions don't have written answers yet."
        description="If you’re wondering whether your project fits, the honest answer takes a short conversation. Tell me what you’re making."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
