import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export type CarouselTestimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  discipline: string;
  projectTitle?: string;
  projectHref?: string;
};

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: CarouselTestimonial[];
}) {
  const [lead, ...supporting] = testimonials.slice(0, 3);

  if (!lead) return null;

  return (
    <section
      className="section-pad border-b border-line bg-surface/40"
      aria-labelledby="testimonials-heading"
    >
      <div className="shell">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow">
              <span className="dot" />
              06 / Kind words
            </p>
            <h2 id="testimonials-heading" className="mt-5 text-heading">
              Words that <em className="italic">stay.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/testimonials"
              prefetch={false}
              className="group inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted transition-colors hover:text-accent"
            >
              All testimonials
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-10 md:mt-14 md:grid-cols-12 md:gap-10 md:pt-14">
          <Reveal className="md:col-span-7">
            <figure>
              <span
                aria-hidden="true"
                className="block select-none font-serif text-[6rem] leading-[0.6] text-line-strong/30"
              >
                “
              </span>
              <blockquote className="mt-5 max-w-[40rem] font-serif text-[clamp(1.8rem,3.3vw,3.1rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                {lead.quote}
              </blockquote>
              <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-[0.82rem] font-medium text-ink">
                  {lead.name}
                </span>
                <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
                <span className="text-[0.78rem] text-muted">
                  {lead.role}, {lead.company}
                </span>
              </figcaption>
              {lead.projectHref && lead.projectTitle ? (
                <Link
                  href={lead.projectHref}
                  prefetch={false}
                  className="group mt-5 inline-flex items-center gap-2 text-[0.78rem] text-ink-soft transition-colors hover:text-accent"
                >
                  <span className="underline decoration-line underline-offset-4 group-hover:decoration-accent">
                    {lead.projectTitle}
                  </span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </Link>
              ) : null}
            </figure>
          </Reveal>

          <div className="md:col-span-5">
            {supporting.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={0.06 + index * 0.04}>
                <figure className="border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-accent">
                    {testimonial.discipline}
                  </p>
                  <blockquote className="mt-3 font-serif text-[clamp(1.15rem,1.65vw,1.55rem)] leading-[1.22] tracking-[-0.015em] text-ink">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-[0.75rem] text-muted">
                    {testimonial.name} · {testimonial.role}, {testimonial.company}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
