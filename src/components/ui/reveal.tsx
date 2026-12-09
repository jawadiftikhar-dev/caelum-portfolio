import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A zero-JavaScript reveal. Content is always visible; browsers that support
 * scroll-driven animations get a subtle rise as the element enters the
 * viewport. No opacity is animated, so content remains legible for assistive
 * technology, screenshots and reduced-motion users.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
}) {
  return (
    <div
      className={cn("reveal", className)}
      data-reveal-delay={delay}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
