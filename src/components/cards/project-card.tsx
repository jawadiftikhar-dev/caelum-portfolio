import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ResponsiveImage } from "@/components/ui/responsive-image";

export function ProjectCard({
  project,
  className,
  artworkClassName,
  showSummary = true,
  number,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw",
}: {
  project: Project;
  className?: string;
  artworkClassName?: string;
  showSummary?: boolean;
  number?: string;
  sizes?: string;
}) {
  return (
    <article className={cn("group", className)}>
      <Link
        href={`/work/${project.slug}`}
        prefetch={false}
        className="block"
        data-cursor-label="View"
      >
        <div
          className={cn(
            "hover-media relative overflow-hidden rounded-[0.35rem] border border-line bg-[#d9ddd5]",
            artworkClassName ?? "aspect-[4/3]",
          )}
        >
          <ResponsiveImage
            src={project.cover.src}
            alt={project.cover.alt}
            sizes={sizes}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/70 via-[#070a0f]/0 to-[#070a0f]/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1d3bff]/10 mix-blend-color"
          />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <span className="rounded-[0.2rem] border border-white/25 bg-black/25 px-2.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-white/90 backdrop-blur-md">
              {project.categories.join(" · ")}
            </span>
            {number ? (
              <span className="font-mono text-[0.6rem] tracking-[0.12em] text-white/65">
                {number}
              </span>
            ) : null}
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
            <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-white/55">
              {project.client} / {project.year}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-[0.2rem] bg-[#d6fa4f] text-[#0b0f15] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h3 className="font-display text-[1.75rem] leading-[0.98] tracking-[-0.045em] transition-colors group-hover:text-accent sm:text-[2rem]">
              {project.title}
            </h3>
            <p className="mt-2 text-[0.82rem] text-muted">{project.subtitle}</p>
            {showSummary ? (
              <p className="mt-2 line-clamp-2 max-w-[34rem] text-[0.82rem] leading-relaxed text-ink-soft">
                {project.summary}
              </p>
            ) : null}
          </div>
          <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
            {project.year}
          </span>
        </div>
      </Link>
    </article>
  );
}
