"use client";

import {
  ArrowUpRight,
  BookOpen,
  Compass,
  FileText,
  HelpCircle,
  Layers,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import type { SearchItem } from "@/lib/search";
import { useBodyLock, useFocusTrap } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { Mark } from "@/components/brand/mark";
import { ResponsiveImage } from "@/components/ui/responsive-image";

const categoryIcons = {
  Page: FileText,
  Project: Layers,
  Service: Compass,
  Journal: BookOpen,
  FAQ: HelpCircle,
} as const;

const categoryOrder: SearchItem["category"][] = [
  "Project",
  "Service",
  "Journal",
  "Page",
  "FAQ",
];

const categoryLabels: Record<SearchItem["category"], string> = {
  Project: "Projects",
  Service: "Services",
  Journal: "Journal",
  Page: "Pages",
  FAQ: "FAQ",
};

const startHrefs = [
  "/work/meridian",
  "/work/terra",
  "/work/forma",
  "/work",
  "/blog",
  "/contact",
];

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMac, setIsMac] = useState(true);
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [indexReady, setIndexReady] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useBodyLock(open);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    setMounted(true);
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent));
  }, []);

  useEffect(() => {
    if (!open || indexReady) return;
    let cancelled = false;
    import("@/lib/search").then((module) => {
      if (cancelled) return;
      setIndex(module.searchIndex);
      setIndexReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [open, indexReady]);

  const results = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    if (!normalized) {
      return startHrefs
        .map((href) => index.find((item) => item.href === href))
        .filter((item): item is SearchItem => Boolean(item));
    }
    const terms = normalized.split(/\s+/);
    return index
      .map((item) => {
        const haystack =
          `${item.title} ${item.description} ${item.keywords ?? ""}`.toLowerCase();
        const score = terms.reduce(
          (total, term) =>
            total +
            (item.title.toLowerCase().includes(term) ? 3 : 0) +
            (haystack.includes(term) ? 1 : 0),
          0,
        );
        return { item, score };
      })
      .filter(({ score }) => score > 0)
      .sort(
        (a, b) =>
          b.score - a.score ||
          categoryOrder.indexOf(a.item.category) -
            categoryOrder.indexOf(b.item.category),
      )
      .slice(0, 16)
      .map(({ item }) => item);
  }, [deferredQuery, index]);

  const grouped = useMemo(
    () =>
      categoryOrder
        .map((category) => ({
          category,
          items: results.filter((item) => item.category === category),
        }))
        .filter((group) => group.items.length > 0),
    [results],
  );

  const flatResults = useMemo(
    () => grouped.flatMap((group) => group.items),
    [grouped],
  );

  const activeItem = flatResults[activeIndex] ?? flatResults[0];

  const counts = useMemo(() => {
    const accumulator: Record<string, number> = {};
    for (const item of index) {
      accumulator[item.category] = (accumulator[item.category] ?? 0) + 1;
    }
    return accumulator;
  }, [index]);

  useEffect(() => {
    setActiveIndex(0);
  }, [deferredQuery, open]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target instanceof HTMLSelectElement) &&
        event.target instanceof HTMLElement &&
        !event.target.isContentEditable
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousActive = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      previousActive?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    const activeElement = listRef.current?.querySelector(
      `[data-index="${activeIndex}"]`,
    );
    activeElement?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const close = () => setOpen(false);

  const navigate = (item: SearchItem) => {
    close();
    router.push(item.href);
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        flatResults.length ? (index + 1) % flatResults.length : 0,
      );
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        flatResults.length
          ? (index - 1 + flatResults.length) % flatResults.length
          : 0,
      );
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (activeItem) navigate(activeItem);
    }
  };

  let flatIndex = -1;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        className="group flex h-10 items-center gap-2 rounded-[0.3rem] border border-lime bg-lime px-3 text-[#0b0f15] transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast"
      >
        <Search className="h-3.5 w-3.5" strokeWidth={1.8} />
        <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.08em] lg:inline">
          Search
        </span>
        <kbd className="hidden rounded-[0.15rem] border border-black/20 px-1 py-0.5 font-mono text-[0.48rem] opacity-65 xl:inline">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      {mounted && open
        ? createPortal(
            <div
              ref={panelRef}
              className="search-overlay on-dark fixed inset-0 z-[95] overflow-y-auto overflow-x-hidden overscroll-contain bg-[#080b10] text-[#f2f3ed]"
              role="dialog"
              aria-modal="true"
              aria-label="Search the studio"
            >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(242,243,237,.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,243,237,.22) 1px, transparent 1px)",
                      backgroundSize: "25% 100%, 100% 9rem",
                    }}
                  />

                  <div className="shell-wide relative flex min-h-[100svh] flex-col pb-5 pt-5 sm:pb-7 sm:pt-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <Logo light />
                        <span className="hidden font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/30 sm:inline">
                          Global index
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={close}
                        className="flex h-10 items-center gap-2 rounded-[0.25rem] border border-white/20 px-3 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/65 transition-colors hover:border-lime hover:bg-lime hover:text-[#0b0f15]"
                        aria-label="Close search"
                      >
                        <span className="hidden sm:inline">Close</span>
                        <X className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>

                    <div className="grid min-w-0 flex-1 gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
                      <div className="flex min-w-0 flex-col lg:col-span-7">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-lime">
                          Search / What are you looking for?
                        </p>

                        <div className="mt-5 flex min-w-0 items-center gap-4 border-b border-white/25 pb-3 transition-colors focus-within:border-lime">
                          <Search
                            className="h-6 w-6 shrink-0 text-lime"
                            strokeWidth={1.5}
                          />
                          <input
                            ref={inputRef}
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            onKeyDown={onInputKeyDown}
                            size={1}
                            placeholder="Search the archive…"
                            aria-label="Search query"
                            role="combobox"
                            aria-expanded="true"
                            aria-controls="search-results"
                            aria-activedescendant={
                              activeItem ? `search-item-${activeIndex}` : undefined
                            }
                            autoComplete="off"
                            className="w-full min-w-0 bg-transparent py-2 font-display text-[clamp(1.9rem,3.8vw,3.7rem)] font-medium leading-none tracking-[-0.045em] text-[#f2f3ed] caret-lime outline-none placeholder:text-white/35"
                          />
                          {query ? (
                            <button
                              type="button"
                              onClick={() => setQuery("")}
                              aria-label="Clear search"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.15rem] border border-white/15 text-white/45 transition-colors hover:border-lime hover:text-lime"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                            </button>
                          ) : (
                            <kbd className="hidden shrink-0 rounded-[0.15rem] border border-white/15 px-2 py-1 font-mono text-[0.52rem] uppercase text-white/30 sm:block">
                              {isMac ? "⌘K" : "Ctrl K"}
                            </kbd>
                          )}
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-4">
                          <p
                            className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-white/35"
                            aria-live="polite"
                          >
                            {deferredQuery.trim()
                              ? `${flatResults.length} result${
                                  flatResults.length === 1 ? "" : "s"
                                } for “${deferredQuery.trim()}”`
                              : "Start with a few things worth seeing"}
                          </p>
                          <span className="hidden font-mono text-[0.52rem] uppercase tracking-[0.1em] text-white/25 sm:inline">
                            ↑↓ to move · enter to open
                          </span>
                        </div>

                        <div
                          ref={listRef}
                          id="search-results"
                          role="listbox"
                          aria-label="Search results"
                          className="mt-6 min-w-0 flex-1"
                        >
                          {!indexReady ? (
                            <div className="flex min-h-[16rem] flex-col justify-center border-t border-white/10 py-10">
                              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-lime">
                                Preparing the index
                              </p>
                              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
                                Loading the complete studio archive…
                              </p>
                            </div>
                          ) : flatResults.length === 0 ? (
                            <div className="flex min-h-[16rem] flex-col justify-center border-t border-white/10 py-10">
                              <Mark className="h-10 w-10 text-lime" />
                              <p className="mt-5 font-display text-3xl tracking-[-0.04em]">
                                Nothing under “{query}”.
                              </p>
                              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/45">
                                Try a broader term — “product”, “brand”, “motion”,
                                “resume” or “pricing” — or just close this and
                                start a conversation.
                              </p>
                              <div className="mt-6 flex flex-wrap gap-2">
                                {["Meridian", "Services", "Motion", "Contact"].map(
                                  (suggestion) => (
                                    <button
                                      key={suggestion}
                                      type="button"
                                      onClick={() => setQuery(suggestion)}
                                      className="rounded-[0.2rem] border border-white/15 px-2.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.06em] text-white/55 transition-colors hover:border-lime hover:text-lime"
                                    >
                                      {suggestion}
                                    </button>
                                  ),
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-5">
                              {grouped.map((group) => (
                                <div key={group.category}>
                                  <p className="mb-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-white/25">
                                    {categoryLabels[group.category]}
                                  </p>
                                  <div>
                                    {group.items.map((item) => {
                                      flatIndex += 1;
                                      const index = flatIndex;
                                      const active = index === activeIndex;
                                      const Icon = categoryIcons[item.category];
                                      return (
                                        <button
                                          key={`${item.category}-${item.href}-${index}`}
                                          type="button"
                                          role="option"
                                          aria-selected={active}
                                          id={`search-item-${index}`}
                                          data-index={index}
                                          onMouseEnter={() => setActiveIndex(index)}
                                          onClick={() => navigate(item)}
                                          className={cn(
                                            "group flex w-full items-center gap-4 rounded-[0.2rem] border-b border-white/10 px-2 py-3.5 text-left transition-colors",
                                            active
                                              ? "border-transparent bg-lime px-4 text-[#0b0f15]"
                                              : "text-[#f2f3ed] hover:bg-white/[0.04]",
                                          )}
                                        >
                                          <span
                                            className={cn(
                                              "hidden w-6 shrink-0 font-mono text-[0.55rem] sm:block",
                                              active ? "text-[#0b0f15]/45" : "text-white/25",
                                            )}
                                          >
                                            {String(index + 1).padStart(2, "0")}
                                          </span>
                                          <Icon
                                            className={cn(
                                              "h-4 w-4 shrink-0",
                                              active ? "text-[#0b0f15]/65" : "text-lime/70",
                                            )}
                                            strokeWidth={1.5}
                                          />
                                          <span className="min-w-0 flex-1">
                                            <span className="block truncate font-display text-[1.1rem] font-medium tracking-[-0.03em] sm:text-[1.3rem]">
                                              {item.title}
                                            </span>
                                            <span
                                              className={cn(
                                                "mt-0.5 block truncate text-[0.72rem]",
                                                active
                                                  ? "text-[#0b0f15]/55"
                                                  : "text-white/55",
                                              )}
                                            >
                                              {item.description}
                                            </span>
                                          </span>
                                          <span
                                            className={cn(
                                              "hidden font-mono text-[0.5rem] uppercase tracking-[0.1em] sm:block",
                                              active
                                                ? "text-[#0b0f15]/45"
                                                : "text-white/25",
                                            )}
                                          >
                                            {item.category}
                                          </span>
                                          <ArrowUpRight
                                            className={cn(
                                              "h-4 w-4 shrink-0 transition-transform",
                                              active
                                                ? "text-[#0b0f15]/60"
                                                : "text-white/30",
                                            )}
                                            strokeWidth={1.6}
                                          />
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <aside className="hidden lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col">
                        <div
                          key={activeItem?.href ?? "empty"}
                          className="preview-enter flex flex-col"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[0.35rem] border border-white/12 bg-[#111722]">
                              {activeItem?.image ? (
                                <>
                                  <ResponsiveImage
                                    src={activeItem.image.src}
                                    alt={activeItem.image.alt}
                                    sizes="(max-width: 1024px) 1px, 30vw"
                                    className="absolute inset-0 h-full w-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/75 via-transparent to-transparent" />
                                </>
                              ) : (
                                <div className="flex h-full flex-col justify-between bg-[#1d3bff] p-5 text-[#f2f3ff]">
                                  <Mark className="h-12 w-12 text-lime" />
                                  <div>
                                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/55">
                                      Index / {activeItem?.category ?? "Search"}
                                    </p>
                                    <p className="mt-2 font-display text-2xl leading-none tracking-[-0.04em]">
                                      {activeItem?.category ?? "Caelum Studio"}
                                    </p>
                                  </div>
                                </div>
                              )}
                              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
                                <span className="rounded-[0.15rem] border border-white/20 bg-black/25 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.09em] text-white/70 backdrop-blur-md">
                                  {activeItem?.category ?? "Search"}
                                </span>
                                <span className="font-mono text-[0.5rem] text-white/50">
                                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                                  {String(flatResults.length).padStart(2, "0")}
                                </span>
                              </div>
                            </div>

                            <div className="mt-5 border-b border-white/12 pb-5">
                              <p className="font-display text-[1.55rem] leading-tight tracking-[-0.04em]">
                                {activeItem?.title ?? "Search the studio"}
                              </p>
                              <p className="mt-2 text-[0.8rem] leading-relaxed text-white/55">
                                {activeItem?.description ??
                                  "Projects, services, notes and practical answers — all in one index."}
                              </p>
                              {activeItem ? (
                                <button
                                  type="button"
                                  onClick={() => navigate(activeItem)}
                                  className="mt-4 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-lime transition-opacity hover:opacity-70"
                                >
                                  Open result
                                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
                                </button>
                              ) : null}
                            </div>
                        </div>

                        <div className="mt-auto pt-8">
                          <p className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-white/25">
                            Browse the index
                          </p>
                          <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2">
                            {categoryOrder.map((category) => (
                              <li
                                key={category}
                                className="flex items-baseline justify-between border-b border-white/10 py-1.5"
                              >
                                <span className="text-[0.72rem] text-white/50">
                                  {categoryLabels[category]}
                                </span>
                                <span className="font-mono text-[0.5rem] text-white/40">
                                  {String(counts[category] ?? 0).padStart(2, "0")}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-5 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-white/20">
                            Try “product”, “identity”, “motion”, “résumé” or
                            “pricing”.
                          </p>
                        </div>
                      </aside>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/25">
                        Search the complete studio archive
                      </span>
                      <div className="flex items-center gap-4 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/30">
                        <span>↑↓ navigate</span>
                        <span>↵ open</span>
                        <span>esc close</span>
                      </div>
                    </div>
                  </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
