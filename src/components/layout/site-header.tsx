import Link from "next/link";
import { ArrowUpRight, Download, Moon, Search, Sun } from "lucide-react";
import { menuNavigation, primaryNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { Mark } from "@/components/brand/mark";

const exploreLinks = [
  { label: "Home", href: "/", index: "01" },
  { label: "Selected work", href: "/work", index: "02" },
  { label: "About", href: "/about", index: "03" },
  { label: "Services", href: "/services", index: "04" },
  { label: "Journal", href: "/blog", index: "05" },
];

const profileLinks =
  menuNavigation.find((group) => group.title === "Profile")?.links ?? [];
const moreLinks =
  menuNavigation.find((group) => group.title === "More")?.links ?? [];

export function SiteHeader() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/95">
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
              className="link-line font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-accent"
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
          <Link
            href="/search"
            aria-label="Search the site"
            className="flex h-10 items-center gap-2 rounded-[0.3rem] border border-lime bg-lime px-3 text-[#0b0f15] transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.08em] lg:inline">
              Search
            </span>
            <kbd className="hidden rounded-[0.15rem] border border-black/20 px-1 py-0.5 font-mono text-[0.48rem] opacity-65 xl:inline">
              ⌘K
            </kbd>
          </Link>
          <Link
            href="/contact"
            className="btn btn-primary hidden !min-h-[2.55rem] !px-3.5 xl:inline-flex"
          >
            Let’s talk
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </Link>

          <button
            type="button"
            data-theme-toggle
            aria-label="Toggle colour theme"
            className="hidden h-10 w-10 items-center justify-center rounded-[0.3rem] border border-line text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:inline-flex"
          >
            <Sun className="h-4 w-4 dark:hidden" strokeWidth={1.5} />
            <Moon className="hidden h-4 w-4 dark:block" strokeWidth={1.5} />
          </button>

          <details className="site-menu group relative">
            <summary className="flex h-10 cursor-pointer list-none items-center gap-2.5 rounded-[0.3rem] border border-line bg-transparent pl-3.5 pr-3 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper [&::-webkit-details-marker]:hidden">
              <span className="hidden sm:inline">Menu</span>
              <span className="relative flex h-5 w-5 flex-col items-center justify-center gap-[5px]">
                <span className="h-px w-3.5 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="h-px w-3.5 bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </summary>

            <div className="fixed inset-x-0 top-[68px] z-[80] max-h-[calc(100svh-68px)] overflow-y-auto border-t border-white/10 bg-[#080b10] text-[#f2f3ed] sm:top-[76px]">
              <div className="shell-wide grid gap-10 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <div className="md:col-span-7">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/35">
                    Navigate
                  </p>
                  <nav aria-label="Site menu" className="mt-4">
                    <ul className="border-t border-white/10">
                      {exploreLinks.map((link) => (
                        <li key={link.href} className="border-b border-white/10">
                          <Link
                            href={link.href}
                            className="group flex items-center justify-between gap-5 py-3"
                          >
                            <span className="flex items-baseline gap-4">
                              <span className="font-mono text-[0.58rem] text-white/30">
                                {link.index}
                              </span>
                              <span className="font-display text-[clamp(1.8rem,4vw,3.4rem)] font-medium leading-[0.95] tracking-[-0.05em] transition-colors group-hover:text-lime">
                                {link.label}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="h-5 w-5 shrink-0 -translate-y-1 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime"
                              strokeWidth={1.3}
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 md:col-span-5 md:pl-8">
                  <MenuLinkGroup title="Profile" links={profileLinks} />
                  <MenuLinkGroup title="More" links={moreLinks} />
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
                        {siteConfig.location.city},{" "}
                        {siteConfig.location.country} ·{" "}
                        {siteConfig.location.timezoneLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="shell-wide flex flex-col gap-4 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {siteConfig.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-lime"
                    >
                      {social.label}
                    </a>
                  ))}
                  <a
                    href={siteConfig.repository.download}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-lime"
                  >
                    <Download className="h-2.5 w-2.5" strokeWidth={1.7} />
                    Download source
                  </a>
                  <a
                    href={siteConfig.repository.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-lime"
                  >
                    GitHub
                  </a>
                </div>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/25">
                  © {new Date().getFullYear()} Elias Caelum — Lisbon
                </p>
              </div>
            </div>
          </details>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="header-progress absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-lime"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.addEventListener("click",function(e){var a=e.target.closest(".site-menu a");if(a){var d=a.closest("details");if(d)d.open=false;}var t=e.target.closest("[data-theme-toggle]");if(t){var dark=document.documentElement.classList.toggle("dark");try{localStorage.setItem("caelum-theme",dark?"dark":"light");}catch(e){}}});document.addEventListener("keydown",function(e){if(e.key==="Escape"){document.querySelectorAll(".site-menu[open]").forEach(function(d){d.open=false;});}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){e.preventDefault();location.href="${withBasePath("/search/")}";}});`,
        }}
      />
    </header>
  );
}

function MenuLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/30">
        {title}
      </p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-baseline gap-2 text-[0.95rem] text-white/65 transition-colors hover:text-white"
            >
              {link.label}
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
