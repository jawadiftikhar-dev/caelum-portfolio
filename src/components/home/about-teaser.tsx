import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { ResponsiveImage } from "@/components/ui/responsive-image";

export function AboutTeaser() {
  return (
    <section className="section-pad">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[26rem] lg:mx-0">
              <div className="portrait-frame relative aspect-[4/5] overflow-hidden">
                <ResponsiveImage
                  src="/images/portrait.jpg"
                  alt="Elias Caelum, independent design engineer, against a plaster wall"
                  widths={[400, 800, 1200]}
                  sizes="(max-width: 1024px) 80vw, 26rem"
                  className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/20 bg-black/25 p-4 text-white backdrop-blur-sm">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em]">
                    The designer / Lisbon, 2026
                  </span>
                  <span className="font-mono text-[0.55rem] text-white/60">
                    38.7°N
                  </span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-6 -z-10 h-full w-full border border-line bg-accent/[0.07]"
              />
              <div className="absolute -left-4 top-8 hidden h-20 w-20 items-center justify-center rounded-full border border-line bg-surface text-center font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-muted sm:flex">
                Est.
                <br />
                2016
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-10 xl:pl-20">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" />
                03 / A little context
              </p>
              <h2 className="mt-6 max-w-[44rem] text-heading">
                A designer who ships. An engineer who cares how it{" "}
                <em className="italic">feels.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead mt-8 max-w-[38rem]">
                I work at the seam between product design and front-end
                engineering. That usually means fewer handoffs, sharper decisions
                and a final product that looks like the idea we started with.
              </p>
              <p className="mt-6 max-w-[36rem] text-[0.95rem] leading-[1.75] text-ink-soft">
                Raised in Porto, based in Lisbon. Ten years of designing and
                building digital products for founders, product teams and
                cultural institutions across Europe. I keep the studio
                deliberately small: a few deep partnerships each year, direct
                communication, and a genuine interest in the unglamorous parts
                that make a product feel trusted.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 text-sm font-medium"
                >
                  <span className="link-line">More about me</span>
                  <span className="arrow-circle h-9 w-9">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="availability-dot" aria-hidden="true" />
                  {siteConfig.availability.label}
                </div>
              </div>
              <p className="mt-10 font-serif text-3xl italic tracking-[-0.03em] text-ink-soft">
                Elias
              </p>
              <p className="mt-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                Independent design engineer
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
