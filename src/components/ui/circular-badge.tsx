"use client";

import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CircularBadge({
  text,
  className,
  centerHref = "/contact",
}: {
  text: string;
  className?: string;
  centerHref?: string;
}) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      className={cn(
        "relative flex h-32 w-32 shrink-0 items-center justify-center text-ink",
        className,
      )}
    >
      <svg
        viewBox="0 0 100 100"
        className="animate-spin-slow absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id={`badge-${id}`}
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            fill="none"
          />
        </defs>
        <text className="fill-current font-mono text-[6.2px] uppercase tracking-[0.22em]">
          <textPath href={`#badge-${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <a
        href={centerHref}
        aria-label="Start a conversation"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-current/20 bg-lime text-[#0b0f15] transition-transform duration-300 hover:scale-110"
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
      </a>
    </div>
  );
}
