import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";

export function ProcessSection() {
  return (
    <section className="on-dark relative overflow-hidden bg-[#080b10] text-[#f2f3ed]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08] dot-grid"
      />
      <div className="shell section-pad relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow !text-[#f2f3ed]/45">
                <span className="dot" />
                05 / How it works
              </p>
              <h2 className="mt-6 max-w-[30rem] font-display text-[clamp(2.5rem,4.5vw,4.3rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
                Five steps.
                <br />
                <span className="font-serif italic font-normal text-lime">No theatre.</span>
              </h2>
              <p className="mt-6 max-w-[24rem] text-sm leading-relaxed text-[#f2f3ed]/55">
                A process built on honest conversations, visible progress and
                the belief that good work does not need a dramatic reveal.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-medium text-[#f2f3ed]"
              >
                <span className="link-line">Talk through your project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-0 border-t border-white/15 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3 lg:border-t-0">
            {siteConfig.process.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.05}
                className={
                  index === 0
                    ? "lg:col-start-1 lg:row-start-1"
                    : index === 1
                      ? "lg:col-start-2 lg:row-start-1"
                      : index === 2
                        ? "lg:col-start-3 lg:row-start-1"
                        : index === 3
                          ? "lg:col-start-1 lg:row-start-2"
                          : "lg:col-start-2 lg:row-start-2"
                }
              >
                <div className="h-full border-b border-white/15 py-6 sm:px-5 lg:border-b-0 lg:border-l lg:border-white/15 lg:py-2 lg:pl-5 lg:pr-2">
                  <p className="font-mono text-[0.62rem] tracking-[0.12em] text-lime">
                    {step.number}
                  </p>
                  <h3 className="mt-5 font-display text-[1.55rem] font-medium tracking-[-0.04em]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-[15rem] text-[0.78rem] leading-[1.65] text-[#f2f3ed]/50">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2} className="hidden lg:col-start-3 lg:row-start-2 lg:block">
              <div className="flex h-full items-end border-l border-white/15 px-5 pb-6 pt-2">
                <p className="max-w-[13rem] font-serif text-[1.4rem] italic leading-tight text-[#f2f3ed]/45">
                  “The process is the product, too.”
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
