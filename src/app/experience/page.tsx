import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { education, speaking } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "A decade of product design and engineering — from Studio Mono in Lisbon to Fieldwork in London, Northline in Berlin and independent practice at Caelum Studio.",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experience — Elias Caelum",
    description:
      "Ten years of designing and building digital products. A professional timeline.",
    url: "/experience",
    images: [ogImage],
  },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Profile / Experience"
        title={
          <>
            A decade
            <br /> of making <em className="italic">things real.</em>
          </>
        }
        intro="Studios, in-house teams, agencies and now an independent practice. Different contexts, the same through-line: work that treats design and engineering as one conversation."
        breadcrumb={[{ label: "Experience" }]}
        meta={[
          { label: "Years in practice", value: "10" },
          { label: "Cities", value: "Lisbon · London · Berlin" },
          { label: "Industries", value: "6" },
          { label: "Currently", value: "Independent, Lisbon" },
        ]}
      />

      <section className="border-y border-line bg-surface/35">
        <div className="shell">
          <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { value: "10+", label: "Years of practice" },
              { value: "40+", label: "Products & launches" },
              { value: "4", label: "Long-term partnerships" },
            ].map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06}>
                <div className="flex items-baseline justify-between gap-4 py-6 sm:flex-col sm:items-start sm:px-8 sm:py-8 sm:first:pl-0 sm:last:pr-0">
                  <p className="stat-value text-[2.8rem] sm:text-[3.5rem]">
                    {stat.value}
                  </p>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" />
                01 / The timeline
              </p>
              <h2 className="mt-5 text-heading">
                Where I’ve
                <br /> <em className="italic">worked.</em>
              </h2>
            </Reveal>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <p className="max-w-[21rem] text-sm leading-relaxed text-muted sm:text-right">
                Expand any chapter for the details. Or take the concise version
                with you.
              </p>
              <Link href="/resume" className="btn btn-outline">
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                View résumé
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <ExperienceTimeline />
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
                  02 / Outside the office
                </p>
                <h2 className="mt-5 text-heading">
                  Talks, notes
                  <br /> and <em className="italic">teaching.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  I learn best when I have to explain something. These are a few
                  recent rooms I’ve had the pleasure of thinking out loud in.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-line">
                {speaking.map((talk, index) => (
                  <Reveal key={talk.title} delay={index * 0.05}>
                    <div className="group grid grid-cols-12 items-baseline gap-3 border-b border-line py-5">
                      <span className="col-span-2 font-mono text-[0.6rem] text-accent">
                        {talk.year}
                      </span>
                      <h3 className="col-span-10 font-display text-[1.25rem] font-medium tracking-[-0.035em] transition-colors group-hover:text-accent sm:col-span-5">
                        {talk.title}
                      </h3>
                      <p className="col-span-10 col-start-3 text-[0.78rem] text-muted sm:col-span-5 sm:col-start-8">
                        {talk.venue}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[0.35rem] border border-line bg-paper p-5">
                  <div>
                    <p className="label-text">Education</p>
                    <p className="mt-2 text-[0.88rem]">
                      {education[0].title} · {education[0].institution}
                    </p>
                  </div>
                  <Link
                    href="/education"
                    className="group inline-flex items-center gap-2 text-sm font-medium"
                  >
                    More
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad-sm">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[0.35rem] border border-line bg-surface/50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-[1.6rem] font-medium leading-tight tracking-[-0.04em]">
                Want the one-page version?
              </p>
              <p className="mt-1.5 text-sm text-muted">
                Download the PDF or view the full résumé, print-friendly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/resume" className="btn btn-primary">
                View résumé
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <a
                href={withBasePath("/resume/elias-caelum-resume.pdf")}
                download
                className="btn btn-outline"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="The next chapter"
        title="Perhaps we write the next one together."
        description={`Currently booking new engagements from ${siteConfig.availability.note.split("from ")[1] ?? "early 2027"}.`}
      />
    </>
  );
}
