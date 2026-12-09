"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Counter({
  value,
  suffix = "",
  prefix = "",
  className,
  duration = 1200,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useRef(false);
  const started = useRef(false);
  const [display, setDisplay] = useState(Math.round(value * 0.8));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion.current) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let start = 0;
    const baseline = Math.round(value * 0.8);

    const tick = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(baseline + (value - baseline) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          frame = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { rootMargin: "0px" },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
