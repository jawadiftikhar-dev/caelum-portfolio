"use client";

import { Search, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { faqs, faqCategories } from "@/data/faqs";
import { Accordion } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type Category = (typeof faqCategories)[number];

export function FaqExplorer() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [defaultOpenId, setDefaultOpenId] = useState<string | undefined>(
    undefined,
  );
  const deferredQuery = useDeferredValue(query);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && faqs.some((faq) => faq.id === hash)) {
        setDefaultOpenId(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesCategory =
        category === "All" || faq.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      const haystack =
        `${faq.question} ${faq.answer} ${faq.category} ${faq.keywords ?? ""}`.toLowerCase();
      return normalized.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [category, deferredQuery]);

  const items = filtered.map((faq) => ({
    id: faq.id,
    question: faq.question,
    answer: faq.answer,
    meta: faq.category,
  }));

  return (
    <section>
      <div className="border-y border-line bg-surface/30">
        <div className="shell flex flex-col gap-4 py-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {faqCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    "shrink-0 rounded-[0.25rem] border px-3.5 py-2 text-[0.72rem] transition-colors",
                    category === item
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink-soft hover:border-line-strong hover:text-ink",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-[0.25rem] border border-line bg-paper px-3.5 py-2 transition-colors focus-within:border-accent sm:w-72">
              <Search className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.6} />
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search questions…"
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
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "answer" : "answers"}
            {category !== "All" ? ` · ${category}` : ""}
          </p>
        </div>
      </div>

      <div className="shell section-pad-sm">
        {filtered.length > 0 ? (
          <Accordion items={items} defaultOpenId={defaultOpenId} />
        ) : (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[20rem] flex-col items-center justify-center rounded-[0.35rem] border border-dashed border-line-strong/50 px-6 text-center"
          >
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-accent">
              No answers found
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.05em]">
              That question might be a good one.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Try a different phrase, browse another category, or just ask me
              directly — I answer every genuine enquiry.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="btn btn-outline mt-6"
            >
              Clear search
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
