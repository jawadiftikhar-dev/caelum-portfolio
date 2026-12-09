"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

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
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const testimonial = testimonials[current];

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const total = testimonials.length;

  const next = () => {
    setDirection(1);
    setCurrent((index) => (index + 1) % total);
  };

  const previous = () => {
    setDirection(-1);
    setCurrent((index) => (index - 1 + total) % total);
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const interval = window.setInterval(() => {
      setDirection(1);
      setCurrent((index) => (index + 1) % total);
    }, 9000);
    return () => window.clearInterval(interval);
  }, [paused, total]);

  return (
    <section
      className="section-pad border-b border-line bg-surface/40"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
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
          <Reveal delay={0.08} className="flex items-center gap-3">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous testimonial"
              className="icon-btn"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="icon-btn"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
            </button>
            <span className="ml-2 font-mono text-[0.6rem] tracking-[0.1em] text-muted">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </Reveal>
        </div>

        <div className="relative mt-10 grid gap-8 border-t border-line pt-10 md:mt-14 md:grid-cols-12 md:gap-8 md:pt-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-0 select-none font-serif text-[10rem] leading-none text-line-strong/30"
          >
            “
          </span>
          <div className="relative z-10 md:col-span-3">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
              {testimonial.discipline}
            </p>
            {testimonial.projectHref && testimonial.projectTitle ? (
              <Link
                href={testimonial.projectHref}
                prefetch={false}
                className="group mt-4 inline-flex items-center gap-2 text-[0.8rem] text-ink-soft transition-colors hover:text-accent"
              >
                <span className="underline decoration-line underline-offset-4 group-hover:decoration-accent">
                  {testimonial.projectTitle}
                </span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            ) : null}
          </div>
          <div className="md:col-span-9">
            <div className="relative min-h-[15rem] sm:min-h-[13rem] lg:min-h-[14rem]">
              <figure
                key={testimonial.id}
                className={cn(
                  "quote-enter",
                  direction > 0 ? "quote-enter-forward" : "quote-enter-back",
                )}
                aria-live="polite"
              >
                <blockquote className="max-w-[57rem] font-serif text-[clamp(1.65rem,3.1vw,2.9rem)] leading-[1.13] tracking-[-0.025em] text-ink">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-[0.82rem] font-medium text-ink">
                    {testimonial.name}
                  </span>
                  <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
                  <span className="text-[0.78rem] text-muted">
                    {testimonial.role}, {testimonial.company}
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="mt-8 flex items-center gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Read testimonial from ${item.name}`}
                  aria-current={index === current}
                  className="group relative h-[2px] w-9 overflow-hidden bg-line-strong/40 sm:w-12"
                >
                  <span
                    className={cn(
                      "absolute inset-0 origin-left bg-accent transition-transform duration-500",
                      index === current ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
