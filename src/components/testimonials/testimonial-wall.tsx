"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { useMemo, useState } from "react";
import { testimonials } from "@/data/testimonials";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type Filter = "All" | "Product" | "Brand" | "Web" | "Advisory";
const filters: Filter[] = ["All", "Product", "Brand", "Web", "Advisory"];

export function TestimonialWall() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();

  const counts = useMemo(
    () =>
      testimonials.reduce<Record<string, number>>(
        (accumulator, testimonial) => {
          accumulator[testimonial.discipline] =
            (accumulator[testimonial.discipline] ?? 0) + 1;
          return accumulator;
        },
        { All: testimonials.length },
      ),
    [],
  );

  const filtered = useMemo(
    () =>
      filter === "All"
        ? testimonials
        : testimonials.filter((item) => item.discipline === filter),
    [filter],
  );

  return (
    <div>
      <div className="border-y border-line bg-surface/30">
        <div className="shell flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "flex items-center gap-1.5 rounded-[0.25rem] border px-3.5 py-2 text-[0.72rem] transition-all",
                  filter === item
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-ink-soft hover:border-line-strong hover:text-ink",
                )}
              >
                {item}
                <span
                  className={cn(
                    "font-mono text-[0.55rem]",
                    filter === item ? "text-paper/55" : "text-muted",
                  )}
                >
                  {counts[item] ?? 0}
                </span>
              </button>
            ))}
          </div>
          <p
            className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
            aria-live="polite"
          >
            {filtered.length} {filtered.length === 1 ? "voice" : "voices"}
          </p>
        </div>
      </div>

      <div className="shell section-pad-sm">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            layout
            className="grid gap-4 md:grid-cols-2"
          >
            {filtered.map((testimonial, index) => {
              const project = testimonial.projectSlug
                ? projects.find((item) => item.slug === testimonial.projectSlug)
                : null;
              return (
                <motion.figure
                  layout
                  key={testimonial.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.4,
                    delay: reduceMotion ? 0 : Math.min(index * 0.03, 0.18),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn(
                    "group flex flex-col justify-between rounded-[0.35rem] border border-line bg-surface/45 p-6 transition-colors hover:bg-elevated/40 sm:p-7",
                    filter === "All" && index === 0 && "md:col-span-2",
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <Quote
                        className="h-5 w-5 text-accent"
                        strokeWidth={1.3}
                      />
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted">
                        {testimonial.discipline} ·{" "}
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <blockquote
                      className={cn(
                        "mt-6 font-serif leading-[1.2] tracking-[-0.025em] text-ink",
                        filter === "All" && index === 0
                          ? "max-w-[52rem] text-[clamp(1.6rem,2.8vw,2.5rem)]"
                          : "text-[clamp(1.25rem,2vw,1.6rem)]",
                      )}
                    >
                      “{testimonial.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
                    <div>
                      <p className="text-[0.82rem] font-medium text-ink">
                        {testimonial.name}
                      </p>
                      <p className="mt-1 text-[0.72rem] text-muted">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                    {project ? (
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-[0.7rem] text-ink-soft transition-colors hover:text-accent"
                      >
                        <span className="underline decoration-line underline-offset-4">
                          {project.title}
                        </span>
                        <ArrowUpRight
                          className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </Link>
                    ) : null}
                  </figcaption>
                </motion.figure>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
