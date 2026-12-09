import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Expertise() {
  return (
    <section className="border-y border-line bg-surface/45">
      <div className="shell section-pad">
        <SectionHeading
          index="02"
          eyebrow="What I do"
          title={
            <>
              Four ways in.
              <br /> One considered <em className="italic">practice.</em>
            </>
          }
          description="Most projects need more than one of these. The point is not the label — it’s that strategy, design and code stay in the same conversation."
          action={{ label: "Services in detail", href: "/services" }}
        />

        <div className="mt-12 border-t border-line md:mt-16">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid grid-cols-12 items-start gap-x-4 gap-y-3 border-b border-line p-7 transition-colors hover:bg-elevated/45 sm:items-center md:p-8"
                data-cursor-label="Explore"
              >
                <span className="col-span-2 font-mono text-[0.6rem] tracking-[0.12em] text-muted sm:col-span-1">
                  {service.number}
                </span>
                <div className="col-span-10 sm:col-span-4 lg:col-span-3">
                  <h3 className="font-display text-[1.55rem] font-medium leading-none tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-1 md:text-[1.9rem]">
                    {service.title}
                  </h3>
                </div>
                <p className="col-span-10 col-start-3 max-w-[28rem] text-[0.85rem] leading-relaxed text-ink-soft sm:col-span-5 sm:col-start-6 lg:col-span-4 lg:col-start-5">
                  {service.tagline}
                </p>
                <div className="col-span-10 col-start-3 flex items-center justify-between gap-2 sm:col-span-2 sm:col-start-11 sm:justify-end lg:col-span-4 lg:col-start-9">
                  <span className="hidden font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted xl:inline">
                    {service.timeline}
                  </span>
                  <span className="arrow-circle h-9 w-9 border-line">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[28rem] text-sm leading-relaxed text-ink-soft">
            Not sure which shape your project needs? That is usually where the
            best conversations start.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-sm font-medium"
          >
            <span className="link-line">Bring me the messy version</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
