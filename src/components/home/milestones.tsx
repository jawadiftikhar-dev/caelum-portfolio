import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Milestones() {
  return (
    <section className="border-t border-line">
      <div className="shell section-pad-sm">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading
              index="04"
              eyebrow="A few milestones"
              title={
                <>
                  Not a wall of
                  <br />
                  <em className="italic">logos.</em>
                </>
              }
              description="The moments that shaped the practice — measured in work that shipped and relationships that lasted."
            />
          </div>
          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {siteConfig.milestones.map((milestone, index) => (
                <Reveal key={milestone.year} delay={index * 0.05}>
                  <div className="grid grid-cols-12 gap-3 border-b border-line py-5 sm:gap-5 sm:py-6">
                    <span className="col-span-3 font-mono text-[0.65rem] tracking-[0.1em] text-accent-text sm:col-span-2">
                      {milestone.year}
                    </span>
                    <h3 className="col-span-9 font-display text-[1.2rem] font-medium leading-tight tracking-[-0.035em] sm:col-span-4 sm:text-[1.35rem]">
                      {milestone.title}
                    </h3>
                    <p className="col-span-12 col-start-4 max-w-[28rem] text-[0.8rem] leading-relaxed text-muted sm:col-span-6 sm:col-start-7">
                      {milestone.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
