import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { Logo } from "@/components/brand/logo";
import { Mark } from "@/components/brand/mark";
import { LocalTime } from "@/components/layout/local-time";
import { Marquee, MarqueeItem } from "@/components/ui/marquee";

const indexLinks = footerNavigation
  .flatMap((group) => group.links)
  .filter(
    (link, index, all) => all.findIndex((item) => item.href === link.href) === index,
  );

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark relative overflow-hidden bg-[#080b10] text-[#f2f3ed]">
      <div className="border-b border-black/10 bg-lime text-[#0b0f15]">
        <Marquee duration={52} className="py-3">
          {[
            "Open for select projects",
            "Product design",
            "Design engineering",
            "Brand systems",
            "Lisbon / worldwide",
            "Booking 2027",
          ].map((item) => (
            <MarqueeItem key={item} className="gap-5 px-5 md:gap-7 md:px-7">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em]">
                {item}
              </span>
            </MarqueeItem>
          ))}
        </Marquee>
      </div>

      <div className="shell relative py-16 lg:py-24">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
          <Logo light />
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/55">
            Independent design engineer / Lisbon
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-lime">
              Start something / {new Date().getFullYear()}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-6 block w-fit font-display text-[clamp(2.8rem,6.4vw,6.7rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
            >
              hello@
              <br />
              <span className="text-lime transition-colors group-hover:text-[#f2f3ed]">
                eliascaelum.com
              </span>
              <ArrowUpRight
                className="ml-2 inline h-[0.55em] w-[0.55em] text-lime transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2"
                strokeWidth={1.4}
              />
            </a>
            <p className="mt-8 max-w-[29rem] text-sm leading-[1.75] text-white/55">
              Have a product that needs clarity, a brand that needs courage or a
              site that deserves a better ending? Tell me what you’re making.
              I reply to every genuine enquiry.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-lime">
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </Link>
              <Link href="/resume" className="btn btn-invert">
                Read the résumé
                <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <Link href="/free-portfolio-template" className="btn btn-invert">
                Get the free template
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[0.35rem] bg-[#1d3bff] p-6 text-[#f2f3ff] sm:p-7">
              <Mark className="h-14 w-14 text-lime" />
              <div className="mt-14 grid gap-4 border-t border-white/20 pt-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/80">
                    Availability
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    Select projects / 2027
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/80">
                    Studio time
                  </p>
                  <p className="mt-2 text-sm">
                    <LocalTime />
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/80">
                    Based in
                  </p>
                  <p className="mt-2 text-sm">Lisbon, Portugal</p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/80">
                    Coordinates
                  </p>
                  <p className="mt-2 text-sm">38.7223° N, 9.1393° W</p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/15"
              />
              <div
                aria-hidden="true"
                className="absolute -right-2 -top-2 h-20 w-20 rounded-full border border-white/15"
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[0.35rem] border border-white/12 p-4">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-lime">
                  Elsewhere
                </p>
                <ul className="mt-4 space-y-2.5">
                  {siteConfig.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[0.78rem] text-white/65 transition-colors hover:text-lime"
                      >
                        {social.label}
                        <ArrowUpRight className="h-2.5 w-2.5 opacity-40 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[0.35rem] border border-white/12 p-4">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-lime">
                  Occasional letters
                </p>
                <p className="mt-3 text-[0.72rem] leading-relaxed text-white/60">
                  Notes on design, engineering and the in-between.
                </p>
                <a
                  href={`mailto:${siteConfig.email}?subject=Newsletter%20subscription`}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-lime transition-opacity hover:opacity-70"
                >
                  Subscribe by email
                  <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={1.7} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/12 pt-7">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/60">
            Index / {new Date().getFullYear()}
          </p>
          <nav aria-label="Footer" className="mt-5">
            <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
              {indexLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="group inline-flex items-baseline gap-2 text-[0.82rem] text-white/65 transition-colors hover:text-lime"
                  >
                    <span className="font-mono text-[0.5rem] text-white/55">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/55">
            © {new Date().getFullYear()} Elias Caelum · Design engineer
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              Terms
            </Link>
            <Link
              href="/sitemap.xml"
              className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              Sitemap
            </Link>
            <Link
              href="/rss.xml"
              className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              RSS
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              Back to top
              <ArrowUpRight className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/45">
            Built by{" "}
            <a
              href={siteConfig.credits.url}
              target="_blank"
              rel="noreferrer"
              className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-lime"
            >
              {siteConfig.credits.name}
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={siteConfig.repository.download}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              <Download className="h-2.5 w-2.5" strokeWidth={1.7} />
              Download source
            </a>
            <a
              href={siteConfig.repository.url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[0.55rem] uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-lime"
            >
              GitHub repository
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
