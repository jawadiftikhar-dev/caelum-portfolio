"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

export function ExperienceTimeline() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const id = useId();

  return (
    <div className="border-t border-line">
      {experience.map((role, index) => {
        const open = openIndex === index;
        const panelId = `${id}-panel-${index}`;
        const buttonId = `${id}-button-${index}`;

        return (
          <div key={role.company} className="border-b border-line">
            <h2>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="group grid w-full grid-cols-12 items-start gap-x-3 gap-y-3 py-6 text-left sm:items-center sm:gap-x-4 sm:py-8"
              >
                <span className="col-span-3 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.08em] text-muted sm:col-span-2">
                  {role.period}
                </span>
                <span className="col-span-9 sm:col-span-4">
                  <span className="block font-display text-[1.45rem] font-medium leading-tight tracking-[-0.04em] transition-colors group-hover:text-accent sm:text-[1.7rem]">
                    {role.role}
                  </span>
                  <span className="mt-1 block text-[0.78rem] text-muted">
                    {role.company}
                  </span>
                </span>
                <span className="col-span-9 col-start-4 text-[0.78rem] text-ink-soft sm:col-span-3 sm:col-start-7">
                  {role.location}
                </span>
                <span className="col-span-2 hidden font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted sm:col-span-2 sm:col-start-10 sm:block">
                  {role.type}
                </span>
                <span className="col-span-1 flex justify-end sm:col-span-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-[var(--accent-contrast)]">
                    <Plus
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-400",
                        open && "rotate-45",
                      )}
                      strokeWidth={1.5}
                    />
                  </span>
                </span>
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-8 sm:grid-cols-12 sm:pb-10">
                    <div className="sm:col-span-2" />
                    <div className="sm:col-span-6">
                      <p className="max-w-[36rem] text-[0.9rem] leading-[1.75] text-ink-soft">
                        {role.summary}
                      </p>
                    </div>
                    <div className="sm:col-span-4">
                      <ul className="space-y-2.5">
                        {role.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-muted"
                          >
                            <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-accent" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {role.stack.map((item) => (
                          <span key={item} className="chip">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
