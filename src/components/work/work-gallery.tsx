"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpDown, Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { projects, projectCategories } from "@/data/projects";
import type { ProjectCategory } from "@/lib/types";
import { ProjectCard } from "@/components/cards/project-card";
import { cn } from "@/lib/utils";

type CategoryFilter = "All" | ProjectCategory;
type SortOption = "newest" | "oldest" | "az";

export function WorkGallery() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const deferredQuery = useDeferredValue(query);
  const reduceMotion = useReducedMotion();

  const counts = useMemo(() => {
    return projects.reduce<Record<string, number>>(
      (accumulator, project) => {
        project.categories.forEach((item) => {
          accumulator[item] = (accumulator[item] ?? 0) + 1;
        });
        return accumulator;
      },
      { All: projects.length },
    );
  }, []);

  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    return projects
      .filter((project) => {
        const matchesCategory =
          category === "All" || project.categories.includes(category);
        if (!matchesCategory) return false;
        if (!normalized) return true;
        const haystack = [
          project.title,
          project.subtitle,
          project.client,
          project.industry,
          project.summary,
          ...project.categories,
          ...project.stack,
          ...project.scope,
        ]
          .join(" ")
          .toLowerCase();
        return normalized.split(/\s+/).every((term) => haystack.includes(term));
      })
      .sort((a, b) => {
        if (sort === "az") return a.title.localeCompare(b.title);
        if (sort === "oldest") {
          return Number(a.year) - Number(b.year);
        }
        return Number(b.year) - Number(a.year);
      });
  }, [category, deferredQuery, sort]);

  const hasFilters = category !== "All" || query.trim().length > 0;
  const reset = () => {
    setCategory("All");
    setQuery("");
    setSort("newest");
  };

  return (
    <div>
      <div className="border-y border-line">
        <div className="shell py-5">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                {(["All", ...projectCategories] as CategoryFilter[]).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                      className={cn(
                        "flex shrink-0 items-center gap-1.5 rounded-[0.25rem] border px-3.5 py-2 text-[0.72rem] transition-all duration-300",
                        category === item
                          ? "border-ink bg-ink text-paper"
                          : "border-line bg-transparent text-ink-soft hover:border-line-strong hover:text-ink",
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
                  ),
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[0.25rem] border border-line bg-surface/50 px-3.5 py-2 transition-colors focus-within:border-accent sm:w-56 sm:flex-none">
                  <Search className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.6} />
                  <label htmlFor="project-search" className="sr-only">
                    Search projects
                  </label>
                  <input
                    id="project-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search projects, tools…"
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

                <div className="relative flex items-center gap-1.5 rounded-[0.25rem] border border-line px-3 py-2">
                  <ArrowUpDown className="h-3 w-3 text-muted" strokeWidth={1.6} />
                  <label htmlFor="project-sort" className="sr-only">
                    Sort projects
                  </label>
                  <select
                    id="project-sort"
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortOption)}
                    className="cursor-pointer appearance-none bg-transparent pr-1 text-[0.72rem] text-ink-soft outline-none"
                  >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="az">A–Z</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p
                className="whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.08em] text-muted"
                aria-live="polite"
              >
                {String(filtered.length).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")} projects
                {category !== "All" ? ` · ${category}` : ""}
              </p>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted transition-colors hover:text-ink"
                >
                  Clear filters
                  <X className="h-3 w-3" strokeWidth={1.8} />
                </button>
              ) : (
                <span className="hidden font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted sm:inline">
                  2023 — 2026
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="shell section-pad-sm">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-16"
            >
              {filtered.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.45,
                    delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={index === 0 ? "md:col-span-2" : ""}
                >
                  <ProjectCard
                    project={project}
                    number={String(index + 1).padStart(2, "0")}
                    sizes={
                      index === 0
                        ? "100vw"
                        : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                    }
                    artworkClassName={
                      index === 0
                        ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8]"
                        : "aspect-[4/3]"
                    }
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[24rem] flex-col items-center justify-center rounded-[0.35rem] border border-dashed border-line-strong/50 px-6 text-center"
            >
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-accent">
                0 results
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.05em]">
                Nothing found — yet.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                Try a broader search, another discipline or simply clear the
                filters. There are only six case studies, but they cover a lot
                of ground.
              </p>
              <button
                type="button"
                onClick={reset}
                className="btn btn-outline mt-6"
              >
                Clear everything
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
