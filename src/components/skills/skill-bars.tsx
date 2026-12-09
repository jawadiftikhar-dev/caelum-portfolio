"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { SkillGroup } from "@/lib/types";

export function SkillBars({ group, index }: { group: SkillGroup; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="lg:col-span-7">
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {group.skills.map((skill, skillIndex) => (
          <div key={skill.name}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[0.82rem] text-ink-soft">{skill.name}</span>
              <span className="font-mono text-[0.55rem] text-muted">
                {String(skill.level).padStart(2, "0")}
              </span>
            </div>
            <div
              className="mt-2 h-px w-full overflow-hidden bg-line-strong/30"
              role="meter"
              aria-valuenow={skill.level}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${skill.name} proficiency`}
            >
              <motion.div
                className="h-full origin-left bg-ink"
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={inView ? { scaleX: skill.level / 100 } : undefined}
                transition={{
                  duration: 1.1,
                  delay: 0.1 + skillIndex * 0.06 + index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ width: "100%" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
