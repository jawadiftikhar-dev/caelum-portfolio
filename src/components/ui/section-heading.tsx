import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
  align = "start",
}: {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: { label: string; href: string };
  className?: string;
  align?: "start" | "between";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        align === "start" && "md:items-start",
        className,
      )}
    >
      <Reveal className="max-w-[58rem]">
        {eyebrow ? (
          <div className="mb-5 flex items-center gap-3">
            {index ? <span className="section-index">{index}</span> : null}
            {index && eyebrow ? (
              <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            ) : null}
            <span className="eyebrow">{eyebrow}</span>
          </div>
        ) : null}
        <h2 className="text-heading">{title}</h2>
        {description ? (
          <p className="mt-6 max-w-[38rem] text-[0.98rem] leading-[1.7] text-ink-soft md:text-[1.05rem]">
            {description}
          </p>
        ) : null}
      </Reveal>
      {action ? (
        <Reveal delay={0.1} className="shrink-0">
          <Link
            href={action.href}
            prefetch={false}
            className="group inline-flex items-center gap-3 text-sm font-medium"
          >
            <span className="link-line">{action.label}</span>
            <span className="arrow-circle h-9 w-9">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </Link>
        </Reveal>
      ) : null}
    </div>
  );
}
