import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Marquee({
  children,
  className,
  reverse = false,
  duration = 38,
  repeat = 2,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
  repeat?: number;
}) {
  const groups = Array.from({ length: 2 });

  return (
    <div className={cn("marquee", className)}>
      <div
        className={cn("marquee-track", reverse && "marquee-track--reverse")}
        style={
          {
            "--marquee-duration": `${duration}s`,
          } as React.CSSProperties
        }
      >
        {groups.map((_, groupIndex) => (
          <div
            key={groupIndex}
            className="flex shrink-0 items-center"
            aria-hidden={groupIndex === 1}
          >
            {Array.from({ length: repeat }).map((__, repeatIndex) => (
              <div key={repeatIndex} className="flex shrink-0 items-center">
                {children}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MarqueeItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-8 px-6 md:gap-12 md:px-9", className)}>
      {children}
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent/70"
      />
    </span>
  );
}
