"use client";

import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { primaryNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { SearchDialog } from "@/components/layout/search-dialog";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const MenuOverlay = dynamic(
  () =>
    import("@/components/layout/menu-overlay").then(
      (module) => module.MenuOverlay,
    ),
  { ssr: false },
);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell-wide flex h-[68px] items-center justify-between gap-5 sm:h-[76px]">
          <div className="flex items-center gap-7">
            <Logo />
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-line-strong xl:block"
            />
            <span className="label-text hidden xl:block">Design engineer</span>
          </div>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {primaryNavigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                data-active={isActive(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "link-line font-mono text-[0.62rem] uppercase tracking-[0.1em] transition-colors hover:text-accent",
                  isActive(link.href) ? "text-accent" : "text-ink-soft",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2">
            <a
              href={siteConfig.repository.download}
              target="_blank"
              rel="noreferrer"
              aria-label="Download the website source"
              title="Download the source"
              className="hidden h-10 w-10 items-center justify-center rounded-[0.3rem] border border-line text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
            </a>
            <SearchDialog />
            <ThemeToggle className="hidden sm:inline-flex" />
            <Link
              href="/contact"
              className="btn btn-primary hidden !min-h-[2.55rem] !px-3.5 xl:inline-flex"
            >
              Let’s talk
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="group flex h-10 items-center gap-2.5 rounded-[0.3rem] border border-line bg-transparent pl-3.5 pr-3 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <span className="hidden sm:inline">Menu</span>
              <span className="relative flex h-5 w-5 flex-col items-center justify-center gap-[5px]">
                <span className="h-px w-3.5 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="h-px w-3.5 bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="header-progress absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-lime"
        />
      </header>
      {menuOpen ? (
        <MenuOverlay
          open
          onClose={() => setMenuOpen(false)}
          mounted={mounted}
        />
      ) : null}
    </>
  );
}
