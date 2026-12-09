import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatPostDate } from "@/data/posts";
import { ResponsiveImage } from "@/components/ui/responsive-image";

export function PostCard({
  post,
  index = 0,
  className,
  variant = "default",
}: {
  post: Post;
  index?: number;
  className?: string;
  variant?: "default" | "featured" | "compact";
}) {
  if (variant === "compact") {
    return (
      <article className={cn("group border-b border-line", className)}>
        <Link
          href={`/blog/${post.slug}`}
          prefetch={false}
          className="flex items-baseline justify-between gap-6 py-5"
        >
          <div>
            <p className="mono mb-2 text-[0.56rem] uppercase tracking-[0.1em] text-muted">
              {post.category} · {formatPostDate(post.date)}
            </p>
            <h3 className="font-display text-[1.35rem] leading-[1.1] tracking-[-0.035em] transition-colors group-hover:text-accent">
              {post.title}
            </h3>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
            strokeWidth={1.5}
          />
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("group", className)}>
      <Link
        href={`/blog/${post.slug}`}
        prefetch={false}
        className="block"
        data-cursor-label="Read"
      >
        <div
          className={cn(
            "hover-media relative overflow-hidden rounded-[0.35rem] border border-line bg-[#d9ddd5]",
            variant === "featured" ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[16/11]",
          )}
        >
          <ResponsiveImage
            src={post.image.src}
            alt={post.image.alt}
            sizes={
              variant === "featured"
                ? "(max-width: 768px) 100vw, 55vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/55 via-transparent to-[#070a0f]/5"
          />
          <div className="absolute left-4 top-4">
            <span className="rounded-[0.2rem] border border-white/25 bg-black/25 px-2.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-white/90 backdrop-blur-md">
              {post.category}
            </span>
          </div>
          <div className="absolute bottom-4 left-4">
            <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/55">
              Note {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-5">
          <div>
            <div className="flex items-center gap-3 mono text-[0.56rem] uppercase tracking-[0.08em] text-muted">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span className="h-2.5 w-px bg-line-strong" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </div>
            <h3
              className={cn(
                "mt-2.5 font-display leading-[1.02] tracking-[-0.04em] transition-colors group-hover:text-accent",
                variant === "featured" ? "text-[2rem] sm:text-[2.7rem]" : "text-[1.55rem]",
              )}
            >
              {post.title}
            </h3>
            <p className="mt-2 line-clamp-2 max-w-[34rem] text-[0.84rem] leading-relaxed text-ink-soft">
              {post.excerpt}
            </p>
          </div>
          <span className="mt-5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.2rem] border border-line text-muted transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </span>
        </div>
      </Link>
    </article>
  );
}
