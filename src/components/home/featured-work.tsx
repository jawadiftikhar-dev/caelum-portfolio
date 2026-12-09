import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/cards/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function FeaturedWork() {
  const [first, second, third, fourth] = featuredProjects;

  return (
    <section id="work" className="section-pad">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow="Selected work · 2023—2026"
          title={
            <>
              Work that earns
              <br className="hidden sm:block" />{" "}
              <em className="italic">its place.</em>
            </>
          }
          description="Six partnerships across product, brand and the spaces between. Each one started with a real problem and ended with something people use every day."
          action={{ label: "All case studies", href: "/work" }}
        />

        <div className="mt-14 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-12 md:gap-y-20">
          <Reveal className="md:col-span-7">
            <ProjectCard
              project={first}
              number="01"
              artworkClassName="aspect-[16/11]"
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:pt-24">
            <ProjectCard
              project={second}
              number="02"
              artworkClassName="aspect-[4/3]"
            />
          </Reveal>
          <Reveal className="md:col-span-5">
            <ProjectCard
              project={third}
              number="03"
              artworkClassName="aspect-[4/3]"
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:pt-16">
            <ProjectCard
              project={fourth}
              number="04"
              artworkClassName="aspect-[16/11]"
            />
          </Reveal>
        </div>

        <Reveal className="mt-16 flex items-center justify-between gap-6 border-t border-line pt-6">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
            Two more in the archive
          </p>
          <p className="max-w-[26rem] text-right text-sm text-ink-soft">
            Aster Health and Nocturne Records are waiting in the full index.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
