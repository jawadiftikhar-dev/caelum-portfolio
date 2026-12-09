"use client";

import Link from "next/link";
import { ArrowUpRight, Download, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { menuNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { useBodyLock, useFocusTrap } from "@/lib/hooks";
import { Logo } from "@/components/brand/logo";
import { Mark } from "@/components/brand/mark";
import { LocalTime } from "@/components/layout/local-time";

const exploreLinks = [
  { label: "Home", href: "/", index: "01" },
  { label: "Selected work", href: "/work", index: "02" },
  { label: "About", href: "/about", index: "03" },
  { label: "Services", href: "/services", index: "04" },
  { label: "Journal", href: "/blog", index: "05" },
];

export function MenuOverlay({
  open,
  onClose,
  mounted,
}: {
  open: boolean;
  onClose: () => void;
  mounted: boolean;
}) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyLock(open);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      cancelAnimationFrame(frame);
    };
  }, [open, onClose]);

  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  const profileLinks =
    menuNavigation.find((group) => group.title === "Profile")?.links ?? [];
  const moreLinks =
    menuNavigation.find((group) => group.title === "More")?.links ?? [];

  return mounted && open
    ? createPortal(
        <div
          ref={panelRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="menu-overlay on-dark fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-[#080b10] text-[#f2f3ed]"
        >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.13]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(242,243,237,.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,243,237,.1) 1px, transparent 1px)",
                  backgroundSize: "25% 100%, 100% 8rem",
                }}
              />
              <div className="shell-wide relative flex min-h-[100svh] flex-col pb-8 pt-5 sm:pt-6">
                <div className="flex items-center justify-between gap-4">
                  <Logo light />
                  <div className="flex items-center gap-2.5">
                    <MenuThemeToggle />
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={onClose}
                      className="flex items-center gap-2 rounded-[0.25rem] border border-white/20 px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/70 transition-colors hover:border-lime hover:bg-lime hover:text-[#0b0f15]"
                      aria-label="Close menu"
                    >
                      <span className="hidden sm:inline">Close</span>
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <div className="grid flex-1 gap-12 py-14 md:grid-cols-12 md:gap-8 md:py-20">
                  <div className="md:col-span-7 lg:col-span-7">
                    <p className="eyebrow !text-white/45">
                      <span className="dot" />
                      Navigate
                    </p>
                    <Mark className="mt-4 h-7 w-7 text-lime" />
                    <nav aria-label="Primary" className="mt-6">
                      <ul className="border-t border-white/10">
                        {exploreLinks.map((link, index) => (
                          <li
                            key={link.href}
                            className="menu-item border-b border-white/10"
                            style={
                              {
                                "--menu-delay": `${0.08 + index * 0.055}s`,
                              } as CSSProperties
                            }
                          >
                            <Link
                              href={link.href}
                              onClick={onClose}
                              className="group flex items-center justify-between gap-5 py-3.5 sm:py-4"
                            >
                              <span className="flex items-baseline gap-4 sm:gap-6">
                                <span className="mono text-[0.58rem] text-white/30">
                                  {link.index}
                                </span>
                                <span className="font-display text-[clamp(2.2rem,5vw,4.3rem)] font-medium leading-[0.95] tracking-[-0.05em] transition-colors group-hover:text-lime">
                                  {link.label}
                                </span>
                              </span>
                              <ArrowUpRight
                                className="h-6 w-6 shrink-0 -translate-y-1 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime sm:h-8 sm:w-8"
                                strokeWidth={1.3}
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>

                  <div className="grid gap-10 sm:grid-cols-2 md:col-span-5 md:pl-8 lg:col-span-4 lg:col-start-9">
                    <div>
                      <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/30">
                        Profile
                      </p>
                      <ul className="mt-5 space-y-3.5">
                        {profileLinks.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={onClose}
                              className="group inline-flex items-baseline gap-2 text-[0.95rem] text-white/65 transition-colors hover:text-white"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/30">
                        More
                      </p>
                      <ul className="mt-5 space-y-3.5">
                        {moreLinks.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={onClose}
                              className="group inline-flex items-baseline gap-2 text-[0.95rem] text-white/65 transition-colors hover:text-white"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="sm:col-span-2">
                      <div className="rounded-[0.35rem] border border-white/10 bg-white/[0.035] p-4">
                        <span className="availability-pill !border-white/15 !bg-transparent !text-white/60">
                          <span className="availability-dot" />
                          {siteConfig.availability.label}
                        </span>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="mt-5 block font-display text-xl font-medium tracking-[-0.035em] text-white/90 transition-colors hover:text-lime"
                        >
                          {siteConfig.email}
                        </a>
                        <p className="mt-1.5 text-xs text-white/40">
                          {siteConfig.location.city}, {siteConfig.location.country} ·{" "}
                          <LocalTime label="" />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {siteConfig.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-lime"
                      >
                        {social.label}
                      </a>
                    ))}
                    <a
                      href={siteConfig.repository.download}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-lime"
                    >
                      <Download className="h-2.5 w-2.5" strokeWidth={1.7} />
                      Download source
                    </a>
                    <a
                      href={siteConfig.repository.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-lime"
                    >
                      GitHub
                    </a>
                  </div>
                  <p className="mono text-[0.58rem] uppercase tracking-[0.1em] text-white/25">
                    © {new Date().getFullYear()} Elias Caelum — Lisbon
                  </p>
                </div>
              </div>
        </div>,
        document.body,
      )
    : null;
}

function MenuThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle colour theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-[0.25rem] border border-white/20 text-white/70 transition-colors hover:border-lime hover:text-lime"
    >
      <Sun className="h-4 w-4 dark:hidden" strokeWidth={1.5} />
      <Moon className="hidden h-4 w-4 dark:block" strokeWidth={1.5} />
    </button>
  );
}
