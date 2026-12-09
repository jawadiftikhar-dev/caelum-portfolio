import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ServiceIcon } from "@/components/ui/service-icon";
import { Accordion } from "@/components/ui/accordion";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product design, design engineering, brand identity and creative development. How Elias Caelum works with founders and product teams, from discovery to launch.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Elias Caelum",
    description:
      "Four ways to work together: product design, design engineering, brand identity and creative development.",
    url: "/services",
    images: [ogImage],
  },
};

const engagementModels = [
  {
    number: "01",
    title: "Discovery sprint",
    duration: "1–2 weeks",
    description:
      "A focused, paid sprint to name the real problem, map the territory and decide the right next step. Useful when the brief is still fuzzy or the stakes are high.",
    includes: ["Stakeholder interviews", "Problem framing", "Opportunity map", "Clear recommendation"],
  },
  {
    number: "02",
    title: "Project partnership",
    duration: "4–14 weeks",
    description:
      "The full arc: strategy, design, systems and build. One person accountable for the thread from first sketch to production, with specialists brought in where they add value.",
    includes: ["Weekly working sessions", "Design & build", "Testing", "Launch & handover"],
  },
  {
    number: "03",
    title: "Design partner",
    duration: "Monthly",
    description:
      "An ongoing seat at the table for teams that need senior design judgement without a full-time hire. Limited to a few partners per quarter.",
    includes: ["Product direction", "Design reviews", "System stewardship", "On-call advice"],
  },
];

const processFaqs = faqs
  .filter((faq) => ["process", "timeline", "design-and-build", "pricing"].includes(faq.id))
  .map((faq) => ({
    id: faq.id,
    question: faq.question,
    answer: faq.answer,
    meta: faq.category,
  }));

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / Ways to work"
        title={
          <>
            Good work,
            <br /> made in <em className="italic">the open.</em>
          </>
        }
        intro="I work with a small number of teams each year on things that need both a designer’s judgement and an engineer’s understanding. Here’s how that usually looks."
        breadcrumb={[{ label: "Services" }]}
        meta={[
          { label: "Based in", value: "Lisbon, working worldwide" },
          { label: "Availability", value: "Booking from Feb 2027" },
          { label: "Typical engagement", value: "6–14 weeks" },
          { label: "Starting point", value: "A short conversation" },
        ]}
      />

      <section className="pb-10 lg:pb-16">
        <div className="shell">
          <div className="grid overflow-hidden rounded-[0.35rem] border border-line md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={index * 0.05}
                className={index % 2 === 0 ? "md:border-r md:border-line" : ""}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full min-h-[23rem] flex-col justify-between border-b border-line bg-paper p-6 transition-colors duration-500 hover:bg-surface sm:p-8 md:min-h-[26rem]"
                  data-cursor-label="Explore"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.62rem] tracking-[0.12em] text-muted">
                        {service.number}
                      </span>
                      <ServiceIcon
                        name={service.icon}
                        className="h-5 w-5 text-ink-soft transition-colors group-hover:text-accent"
                      />
                    </div>
                    <h2 className="mt-12 font-display text-[2.2rem] font-semibold leading-none tracking-[-0.05em] transition-colors group-hover:text-accent sm:text-[2.7rem]">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-[26rem] text-[0.88rem] leading-[1.7] text-ink-soft">
                      {service.description}
                    </p>
                  </div>
                  <div>
                    <div className="mt-8 flex flex-wrap gap-1.5">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <span key={item.title} className="chip">
                          {item.title}
                        </span>
                      ))}
                      <span className="chip border-transparent text-muted">
                        + more
                      </span>
                    </div>
                    <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                        From {service.timeline}
                      </span>
                      <span className="arrow-circle h-9 w-9">
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </Link>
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
                  02 / Engagements
                </p>
                <h2 className="mt-6 text-heading">
                  Three ways
                  <br /> to <em className="italic">begin.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  Scope follows the problem, not the other way around. If none
                  of these fit, we can shape something honest together.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-4">
                {engagementModels.map((model, index) => (
                  <Reveal key={model.number} delay={index * 0.05}>
                    <div className="group grid gap-5 rounded-[0.35rem] border border-line bg-paper p-5 transition-colors hover:bg-elevated/40 sm:grid-cols-12 sm:items-start sm:p-6">
                      <div className="sm:col-span-4">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[0.6rem] text-accent">
                            {model.number}
                          </span>
                          <span className="chip">{model.duration}</span>
                        </div>
                        <h3 className="mt-4 font-display text-[1.65rem] font-medium leading-tight tracking-[-0.04em]">
                          {model.title}
                        </h3>
                      </div>
                      <div className="sm:col-span-5">
                        <p className="text-[0.85rem] leading-relaxed text-ink-soft">
                          {model.description}
                        </p>
                      </div>
                      <ul className="grid gap-1.5 sm:col-span-3">
                        {model.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[0.75rem] text-muted"
                          >
                            <span className="h-1 w-1 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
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
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  03 / The rhythm
                </p>
                <h2 className="mt-6 text-heading">
                  Calm,
                  <br /> visible <em className="italic">progress.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  You will never wonder what is happening. Weekly working
                  sessions, a live link, and decisions documented as we make
                  them.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              {siteConfig.process.map((step, index) => (
                <Reveal key={step.number} delay={index * 0.04}>
                  <div className="group grid grid-cols-12 gap-4 border-t border-line py-6 last:border-b">
                    <span className="col-span-2 font-mono text-[0.62rem] tracking-[0.1em] text-muted sm:col-span-1">
                      {step.number}
                    </span>
                    <h3 className="col-span-10 font-display text-[1.4rem] font-medium leading-none tracking-[-0.04em] sm:col-span-3">
                      {step.title}
                    </h3>
                    <p className="col-span-10 col-start-3 max-w-[32rem] text-[0.85rem] leading-relaxed text-ink-soft sm:col-span-8 sm:col-start-5">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40">
        <div className="shell section-pad">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  04 / Practical questions
                </p>
                <h2 className="mt-6 text-heading">
                  Before
                  <br /> we <em className="italic">start.</em>
                </h2>
                <p className="mt-6 max-w-[24rem] text-sm leading-relaxed text-ink-soft">
                  The answers to the things most people ask in a first call.
                  Anything missing? Ask directly.
                </p>
                <Link
                  href="/faq"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-medium"
                >
                  <span className="link-line">Read the full FAQ</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Accordion items={processFaqs} defaultOpenId="process" />
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Next step"
        title="Tell me what you're trying to make."
        description="A short note is enough to begin. I’ll reply within two working days with honest questions and a suggested way forward."
      />
    </>
  );
}
