"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { posts, postCategories, featuredPost } from "@/data/posts";
import type { PostCategory } from "@/lib/types";
import { PostCard } from "@/components/cards/post-card";
import { cn } from "@/lib/utils";

type Category = "All" | PostCategory;

export function BlogExplorer() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const reduceMotion = useReducedMotion();

  const counts = useMemo(
    () =>
      posts.reduce<Record<string, number>>(
        (accumulator, post) => {
          accumulator[post.category] = (accumulator[post.category] ?? 0) + 1;
          return accumulator;
        },
        { All: posts.length },
      ),
    [],
  );

  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      const haystack = `${post.title} ${post.excerpt} ${post.category} ${post.content
        .map((block) => ("text" in block ? block.text : ""))
        .join(" ")}`.toLowerCase();
      return normalized.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [category, deferredQuery]);

  const showFeatured =
    category === "All" && !deferredQuery.trim() && filtered.length > 0;
  const remaining = showFeatured
    ? filtered.filter((post) => post.slug !== featuredPost.slug)
    : filtered;

  return (
    <section>
      <div className="border-y border-line bg-surface/30">
        <div className="shell flex flex-col gap-4 py-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {(["All", ...postCategories] as Category[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-[0.25rem] border px-3.5 py-2 text-[0.72rem] transition-colors",
                    category === item
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink-soft hover:border-line-strong hover:text-ink",
                  )}
                >
                  {item}
                  <span
                    className={cn(
                      "font-mono text-[0.55rem]",
                      category === item ? "text-paper/55" : "text-muted",
                    )}
                  >
                    {counts[item] ?? 0}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-[0.25rem] border border-line bg-paper px-3.5 py-2 transition-colors focus-within:border-accent sm:w-72">
              <Search className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.6} />
              <label htmlFor="journal-search" className="sr-only">
                Search journal
              </label>
              <input
                id="journal-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search notes…"
                className="min-w-0 flex-1 bg-transparent text-[0.75rem] text-ink outline-none placeholder:text-muted/65"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-muted transition-colors hover:text-ink"
                >
                  <X className="h-3 w-3" strokeWidth={1.8} />
                </button>
              ) : null}
            </div>
          </div>
          <p
            className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
            aria-live="polite"
          >
            {filtered.length} {filtered.length === 1 ? "note" : "notes"}
            {category !== "All" ? ` · ${category}` : ""}
          </p>
        </div>
      </div>

      <div className="shell section-pad-sm">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length === 0 ? (
            <motion.div
              key="no-results"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[22rem] flex-col items-center justify-center rounded-[0.35rem] border border-dashed border-line-strong/50 px-6 text-center"
            >
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-accent">
                0 notes
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.05em]">
                Nothing on that yet.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                Try another phrase or category. The archive is small by design —
                only things I actually wanted to write.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="btn btn-outline mt-6"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${category}-${deferredQuery}`}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {showFeatured ? (
                <div className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
                    <PostCard
                      post={featuredPost}
                      index={0}
                      variant="featured"
                    />
                  </div>
                  <div className="lg:col-span-4 lg:pb-4">
                    <p className="eyebrow">
                      <span className="dot" />
                      Featured note
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(1.8rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
                      {featuredPost.title}
                    </h2>
                    <p className="mt-3 text-[0.87rem] leading-relaxed text-ink-soft">
                      {featuredPost.excerpt}
                    </p>
                    <p className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                      {featuredPost.category} · {featuredPost.readingTime}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {(showFeatured ? remaining : filtered).map((post, index) => (
                  <motion.div
                    key={post.slug}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.04, 0.16),
                    }}
                  >
                    <PostCard post={post} index={index + 1} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
