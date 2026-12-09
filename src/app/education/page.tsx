import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, BadgeCheck } from "lucide-react";
import { education, certifications, speaking } from "@/data/experience";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Education & certifications",
  description:
    "Academic background, professional development and credentials — from a BA in Interaction Design in Lisbon to accessibility, design systems and motion certifications.",
  alternates: { canonical: "/education" },
  openGraph: {
    title: "Education & certifications — Elias Caelum",
    description:
      "The formal training behind the practice: interaction design, typography, accessibility and design systems.",
    url: "/education",
    images: [ogImage],
  },
};

export default function EducationPage() {
  return (
    <>
      <PageHero
        eyebrow="Profile / Education"
        title={
          <>
            Always a
            <br /> <em className="italic">student.</em>
          </>
        }
        intro="A design degree gave me the vocabulary. Studio practice gave me the craft. The certifications are simply proof that I keep going back to school — usually because a project demanded a better answer."
        breadcrumb={[{ label: "Education" }]}
        meta={[
          { label: "Degree", value: "BA (Hons) Interaction Design" },
          { label: "Graduated", value: "2016, First Class Honours" },
          { label: "Exchange", value: "Werkplaats Typografie, 2015" },
          { label: "Credentials", value: `${certifications.length} & counting` },
        ]}
      />

      <section className="pb-8">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-2">
            {education.map((entry, index) => (
              <Reveal key={entry.title} delay={index * 0.07}>
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[0.35rem] border border-line bg-surface/50 p-6 transition-colors hover:bg-elevated/40 sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                        {entry.period}
                      </span>
                      <GraduationCap
                        className="h-5 w-5 text-ink-soft transition-colors group-hover:text-accent"
                        strokeWidth={1.3}
                      />
                    </div>
                    <h2 className="mt-12 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
                      {entry.title}
                    </h2>
                    <p className="mt-3 text-[0.9rem] text-ink">
                      {entry.institution}
                    </p>
                    <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted">
                      {entry.location}
                    </p>
                    <p className="mt-5 max-w-[32rem] text-[0.86rem] leading-[1.75] text-ink-soft">
                      {entry.description}
                    </p>
                  </div>
                  {entry.distinction ? (
                    <span className="chip mt-8 self-start">
                      {entry.distinction}
                    </span>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40">
        <div className="shell section-pad">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  01 / Professional development
                </p>
                <h2 className="mt-5 text-heading">
                  Keeping the
                  <br /> blade <em className="italic">sharp.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  A credential is not the same as competence. But a deliberate
                  course, finished properly, is a good forcing function for
                  learning something you would otherwise skim.
                </p>
                <div className="mt-7 flex items-center gap-2 text-xs text-muted">
                  <BadgeCheck className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  Last reviewed December 2026
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-line">
                {certifications.map((cert, index) => (
                  <Reveal key={cert.title} delay={index * 0.04}>
                    <div className="group grid grid-cols-12 gap-x-4 gap-y-2 border-b border-line py-6">
                      <span className="col-span-2 font-mono text-[0.6rem] text-accent sm:col-span-1">
                        {cert.year}
                      </span>
                      <div className="col-span-10 sm:col-span-5">
                        <h3 className="text-[0.95rem] font-medium transition-colors group-hover:text-accent">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-[0.75rem] text-muted">
                          {cert.issuer}
                        </p>
                      </div>
                      <p className="col-span-10 col-start-3 max-w-[28rem] text-[0.82rem] leading-relaxed text-ink-soft sm:col-span-6 sm:col-start-7">
                        {cert.focus}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  02 / Speaking & teaching
                </p>
                <h2 className="mt-5 text-heading">
                  Learning
                  <br /> <em className="italic">out loud.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  The fastest way to understand something is to explain it to a
                  room full of people who will ask better questions than you did.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-line">
                {speaking.map((talk, index) => (
                  <Reveal key={talk.title} delay={index * 0.05}>
                    <div className="grid grid-cols-12 items-baseline gap-3 border-b border-line py-5">
                      <span className="col-span-2 font-mono text-[0.6rem] text-accent sm:col-span-1">
                        {talk.year}
                      </span>
                      <h3 className="col-span-10 font-display text-[1.3rem] font-medium tracking-[-0.035em] sm:col-span-6">
                        {talk.title}
                      </h3>
                      <p className="col-span-10 col-start-3 text-[0.8rem] text-muted sm:col-span-5 sm:col-start-8">
                        {talk.venue}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <p className="max-w-[26rem] text-sm leading-relaxed text-ink-soft">
                    Looking for a speaker on design engineering, systems or the
                    craft of the handoff? I’m always open to a good room.
                  </p>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 text-sm font-medium"
                  >
                    <span className="link-line">Invite me to speak</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Keep learning"
        title="The best projects are also the best teachers."
        description="If you’re working on something that demands a new way of thinking, that’s exactly the kind of conversation I want to have."
      />
    </>
  );
}
