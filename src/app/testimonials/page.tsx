import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { TestimonialWall } from "@/components/testimonials/testimonial-wall";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Words from the founders, product leaders and collaborators behind Meridian, Terra, Motive, Forma, Aster and Nocturne.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Testimonials — Elias Caelum",
    description:
      "What it’s like to work with Elias Caelum, in the words of the people who have.",
    url: "/testimonials",
    images: [ogImage],
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client voices / Feedback"
        title={
          <>
            The work is mine.
            <br /> The <em className="italic">proof</em> is theirs.
          </>
        }
        intro="The best measure of a collaboration is not the launch-day screenshot. It’s what the team says months later, once the product has met real users and the dust has settled."
        breadcrumb={[{ label: "Testimonials" }]}
        meta={[
          { label: "Voices", value: "8 collaborators" },
          { label: "Disciplines", value: "Product, brand, web" },
          { label: "Longest partnership", value: "3+ years" },
          { label: "Featured projects", value: "6" },
        ]}
      />

      <section className="pb-10">
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 rounded-[0.35rem] border border-line bg-surface/40 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-4">
                <p className="eyebrow">
                  <span className="dot" />
                  A note on these words
                </p>
                <p className="mt-5 max-w-[19rem] text-sm leading-relaxed text-ink-soft">
                  These are the voices behind the work on this site — the
                  founders and product leaders who lived with the result long
                  after launch. Each quote links back to its case study.
                </p>
              </div>
              <div className="lg:col-span-8">
                <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.025em]">
                  “The best collaborations feel clear before they feel exciting.
                  Everything else — the craft, the pace, the surprise — is built
                  on that clarity.”
                </p>
                <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                  A working principle, not a client quote.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <TestimonialWall />

      <ContactCta
        eyebrow="Your turn"
        title="The next case study could be yours."
        description="If you want a collaborator who cares about the details and tells you the truth, let’s talk about what you’re building."
      />
    </>
  );
}
