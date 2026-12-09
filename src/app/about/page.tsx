import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { experience, education, certifications } from "@/data/experience";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ogImage } from "@/lib/seo";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Elias Caelum is an independent design engineer in Lisbon working between product design and front-end development. The story, values and working philosophy behind the practice.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Elias Caelum",
    description:
      "A designer who ships. An engineer who cares how it feels. The story behind Caelum Studio.",
    url: "/about",
    images: [ogImage],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About / The practice"
        title={
          <>
            Curiosity, patience,
            <br /> and a refusal to let
            <br /> <em className="italic">the details slip.</em>
          </>
        }
        intro="I’m Elias Caelum, an independent design engineer based in Lisbon. For the past decade I’ve been making digital products, identities and interfaces that aim to be useful first and memorable second — though the good ones tend to be both."
        breadcrumb={[{ label: "About" }]}
        meta={[
          { label: "Based in", value: "Lisbon, Portugal" },
          { label: "Practice", value: "Independent since 2022" },
          { label: "Focus", value: "Product, brand & front-end" },
          { label: "Working", value: "Across Europe & North America" },
        ]}
      />

      <section className="pb-8 lg:pb-16">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-[31rem] lg:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -left-5 -top-5 h-40 w-40 border border-accent/30"
                />
                <div className="portrait-frame relative aspect-[4/5] overflow-hidden border border-line">
                  <ResponsiveImage
                    src="/images/portrait.jpg"
                    alt="Elias Caelum photographed against a warm plaster wall in Lisbon"
                    widths={[400, 800, 1200]}
                    priority
                    sizes="(max-width: 1024px) 90vw, 31rem"
                    className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                  <span>Elias Caelum — Lisbon, 2026</span>
                  <span>Portrait 01</span>
                </div>
                <div className="mt-8 flex items-center gap-3 rounded-full border border-line bg-surface px-4 py-2.5">
                  <span className="availability-dot" aria-hidden="true" />
                  <span className="text-[0.75rem]">
                    {siteConfig.availability.label}
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 lg:pl-8 xl:pl-16">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  01 / The short version
                </p>
                <h2 className="mt-6 max-w-[43rem] text-heading">
                  A designer’s eye. An engineer’s hands. A quiet obsession with{" "}
                  <em className="italic">how things feel.</em>
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="lead mt-8 max-w-[38rem]">{siteConfig.about.intro}</p>
                {siteConfig.about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 30)}
                    className="mt-6 max-w-[38rem] text-[0.95rem] leading-[1.78] text-ink-soft"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
              <Reveal delay={0.14}>
                <div className="mt-10 border-t border-line pt-6">
                  <p className="font-serif text-3xl italic tracking-[-0.03em]">
                    Elias
                  </p>
                  <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                    Design engineer · Founder, Caelum Studio
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/45">
        <div className="shell section-pad-sm">
          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-3">
              <p className="eyebrow">
                <span className="dot" />
                The mission
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-9">
              <blockquote className="max-w-[64rem] font-serif text-[clamp(1.9rem,3.7vw,3.6rem)] leading-[1.06] tracking-[-0.03em]">
                “To make digital work that earns attention honestly — through
                clarity, character and care rather than{" "}
                <em className="italic text-accent">noise.</em>”
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="What I believe"
            title={
              <>
                Four working
                <br /> <em className="italic">principles.</em>
              </>
            }
            description="Not a manifesto. Just the things I find myself returning to on every project, whether it’s a first sketch or the final QA pass."
          />
          <div className="mt-12 grid gap-x-10 md:grid-cols-2">
            {siteConfig.values.map((value, index) => (
              <Reveal key={value.number} delay={index * 0.05}>
                <div className="group border-t border-line py-8 md:py-10">
                  <div className="flex items-start justify-between gap-6">
                    <span className="font-mono text-[0.62rem] tracking-[0.12em] text-muted">
                      {value.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-line-strong transition-colors duration-300 group-hover:bg-accent" />
                  </div>
                  <h3 className="mt-8 max-w-[25rem] font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.045em] md:text-[1.95rem]">
                    {value.title}
                  </h3>
                  <p className="mt-3 max-w-[30rem] text-[0.9rem] leading-[1.75] text-ink-soft">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/35">
        <div className="shell section-pad">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  03 / The journey
                </p>
                <h2 className="mt-6 text-heading">
                  A decade,
                  <br /> in <em className="italic">chapters.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  From a first studio job in Lisbon to independent practice via
                  London and Berlin. Different cities, the same fascination:
                  what makes digital work feel human.
                </p>
                <Link
                  href="/experience"
                  className="group mt-7 inline-flex items-center gap-3 text-sm font-medium"
                >
                  <span className="link-line">Full experience</span>
                  <span className="arrow-circle h-9 w-9">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-line">
                {experience.map((role, index) => (
                  <Reveal key={role.company} delay={index * 0.04}>
                    <div className="grid grid-cols-12 gap-3 border-b border-line py-6">
                      <span className="col-span-3 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-muted sm:col-span-2">
                        {role.period}
                      </span>
                      <div className="col-span-9 sm:col-span-4">
                        <h3 className="text-[0.92rem] font-medium">{role.role}</h3>
                        <p className="mt-1 text-[0.78rem] text-muted">
                          {role.company} · {role.location}
                        </p>
                      </div>
                      <p className="col-span-12 col-start-4 text-[0.8rem] leading-relaxed text-ink-soft sm:col-span-6 sm:col-start-7">
                        {role.summary}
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
                  04 / The formal bit
                </p>
                <h2 className="mt-6 text-heading">
                  Always
                  <br /> <em className="italic">learning.</em>
                </h2>
                <p className="mt-6 max-w-[21rem] text-sm leading-relaxed text-ink-soft">
                  A design degree, a typography exchange in Arnhem, and a
                  standing habit of learning in public. The credentials matter
                  less than what they made possible.
                </p>
                <Link
                  href="/education"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-medium"
                >
                  <span className="link-line">Education & certifications</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {education.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full rounded-[0.35rem] border border-line bg-surface/50 p-5">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                      {item.period}
                    </p>
                    <h3 className="mt-4 font-display text-[1.3rem] font-medium leading-tight tracking-[-0.04em]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.8rem] text-muted">
                      {item.institution}
                    </p>
                    {item.distinction ? (
                      <span className="chip mt-4">{item.distinction}</span>
                    ) : null}
                  </div>
                </Reveal>
              ))}
              <Reveal className="sm:col-span-2">
                <div className="rounded-[0.35rem] border border-line p-5">
                  <div className="flex items-center justify-between">
                    <p className="label-text">Selected certifications</p>
                    <span className="font-mono text-[0.58rem] text-muted">
                      {certifications.length} credentials
                    </span>
                  </div>
                  <ul className="mt-4 divide-y divide-line">
                    {certifications.slice(0, 3).map((cert) => (
                      <li
                        key={cert.title}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <span className="text-[0.83rem]">{cert.title}</span>
                        <span className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-muted">
                          {cert.issuer} · {cert.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell section-pad-sm">
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">
                <span className="dot" />
                After hours
              </p>
              <h2 className="mt-5 text-heading-sm">Away from the screen.</h2>
            </Reveal>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
              {siteConfig.about.offScreen.map((item, index) => (
                <Reveal key={item} delay={index * 0.04}>
                  <div className="flex items-baseline gap-4 border-b border-line py-3.5">
                    <span className="font-mono text-[0.55rem] text-accent">
                      0{index + 1}
                    </span>
                    <p className="text-[0.92rem] text-ink-soft">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Say hello"
        title="Good work starts with a good conversation."
        description="No pitch deck required. Tell me what you’re making, where it’s stuck and what a good outcome would feel like."
      />
    </>
  );
}
