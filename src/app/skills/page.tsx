import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillGroups, toolGroups, expertiseAreas } from "@/data/skills";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SkillBars } from "@/components/skills/skill-bars";
import { Marquee, MarqueeItem } from "@/components/ui/marquee";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Skills & expertise",
  description:
    "The capabilities behind the work: product strategy, interaction design, design systems, React and Next.js engineering, typography, motion and accessibility.",
  alternates: { canonical: "/skills" },
  openGraph: {
    title: "Skills & expertise — Elias Caelum",
    description:
      "A broad toolkit with a narrow focus: product design, design engineering and brand systems.",
    url: "/skills",
    images: [ogImage],
  },
};

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities / The toolkit"
        title={
          <>
            A broad toolkit.
            <br /> A narrow <em className="italic">focus.</em>
          </>
        }
        intro="I go deep on the things that decide whether a digital product feels considered: structure, language, interface, motion and the code that carries them. Everything else is a conversation with a specialist."
        breadcrumb={[{ label: "Skills" }]}
        meta={[
          { label: "Core craft", value: "Product design & design engineering" },
          { label: "Engineering", value: "Next.js, React, TypeScript" },
          { label: "Design", value: "Systems, typography, interaction" },
          { label: "Practice", value: "10 years, across 6 industries" },
        ]}
      />

      <section className="border-y border-line bg-surface/35">
        <div className="py-4">
          <Marquee duration={42}>
            {expertiseAreas.map((area) => (
              <MarqueeItem key={area}>
                <span className="font-serif text-[1.35rem] italic tracking-[-0.02em] text-ink-soft">
                  {area}
                </span>
              </MarqueeItem>
            ))}
          </Marquee>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">
                <span className="dot" />
                01 / Capability map
              </p>
              <h2 className="mt-5 text-heading">
                What I bring
                <br /> to the <em className="italic">table.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <p className="max-w-[34rem] text-sm leading-[1.75] text-ink-soft">
                Proficiency is self-assessed and revised honestly each year. It
                is a map, not a scorecard: the interesting work tends to happen
                between the categories, where design decisions meet the
                constraints of a real build.
              </p>
            </Reveal>
          </div>

          <div>
            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                className="grid gap-6 border-b border-line py-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
              >
                <Reveal className="lg:col-span-1">
                  <span className="font-mono text-[0.62rem] tracking-[0.12em] text-accent">
                    0{index + 1}
                  </span>
                </Reveal>
                <Reveal delay={0.04} className="lg:col-span-4">
                  <h3 className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.045em] md:text-[2rem]">
                    {group.title}
                  </h3>
                  <p className="mt-3 max-w-[22rem] text-[0.82rem] leading-relaxed text-muted">
                    {group.description}
                  </p>
                </Reveal>
                <SkillBars group={group} index={index} />
              </div>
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
                  02 / The toolbox
                </p>
                <h2 className="mt-5 text-heading">
                  Tools are
                  <br /> just <em className="italic">tools.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  Chosen for the job, not the logo. I care more about how a tool
                  helps a team think than how impressive it sounds in a stack
                  list.
                </p>
              </Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {toolGroups.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.06}>
                  <div className="h-full rounded-[0.35rem] border border-line bg-paper p-5">
                    <p className="label-text">{group.title}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-line px-2.5 py-1.5 text-[0.72rem] text-ink-soft transition-colors hover:border-accent hover:text-accent"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  03 / What matters
                </p>
                <h2 className="mt-5 text-heading">
                  Beyond the
                  <br /> <em className="italic">software.</em>
                </h2>
                <p className="mt-6 max-w-[28rem] text-sm leading-relaxed text-ink-soft">
                  The tools change. The judgement underneath them is what a
                  project actually hires. These are the things I keep practising.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              {[
                {
                  title: "Asking better questions",
                  body: "The first brief is rarely the real one. A good discovery conversation can save weeks of elegant work on the wrong problem.",
                },
                {
                  title: "Designing for the edge",
                  body: "Empty states, long names, failed payments, slow networks. The unglamorous conditions are where trust is built or lost.",
                },
                {
                  title: "Staying close to the build",
                  body: "The last five percent of a project is mostly judgement. Proximity to production is how that judgement survives.",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="grid gap-3 border-t border-line py-6 sm:grid-cols-12">
                    <span className="font-mono text-[0.55rem] text-muted sm:col-span-1">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-[1.3rem] font-medium tracking-[-0.035em] sm:col-span-4">
                      {item.title}
                    </h3>
                    <p className="text-[0.83rem] leading-relaxed text-ink-soft sm:col-span-7">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.2}>
                <Link
                  href="/work"
                  className="group mt-4 inline-flex items-center gap-3 text-sm font-medium"
                >
                  <span className="link-line">See the evidence</span>
                  <span className="arrow-circle h-9 w-9">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Put it to work"
        title="Capability is only useful when it meets a real problem."
        description="Tell me what you’re making and where it’s stuck. I’ll tell you honestly whether I’m the right person to help."
      />
    </>
  );
}
