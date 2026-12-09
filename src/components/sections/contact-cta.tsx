import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { CircularBadge } from "@/components/ui/circular-badge";
import { Reveal } from "@/components/ui/reveal";

export function ContactCta({
  title = "Let’s make something worth remembering.",
  description = "Have a product, a brand or a problem that deserves careful thinking? Tell me what you’re making.",
  eyebrow = "Start a conversation",
}: {
  title?: string;
  description?: string;
  eyebrow?: string;
}) {
  return (
    <section className="section-pad">
      <div className="shell">
        <Reveal>
          <div className="on-dark relative isolate overflow-hidden rounded-[0.4rem] bg-[#080b10] px-6 py-14 text-[#f2f3ed] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-[0.12] dot-grid"
            />
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/15"
            />
            <div
              aria-hidden="true"
              className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent/25 blur-[110px]"
            />
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow !text-[#f2f3ed]/50">
                  <span className="dot" />
                  {eyebrow}
                </p>
                <h2 className="mt-6 max-w-[52rem] font-display text-[clamp(2.6rem,5.4vw,5.3rem)] font-semibold leading-[0.94] tracking-[-0.055em]">
                  {title.split(" ").map((word, index) =>
                    word.toLowerCase() === "worth" ||
                    word.toLowerCase() === "remembering." ? (
                      <span
                        key={index}
                        className="font-serif font-normal italic tracking-[-0.02em] text-lime"
                      >
                        {word}{" "}
                      </span>
                    ) : (
                      <span key={index}>{word} </span>
                    ),
                  )}
                </h2>
                <p className="mt-7 max-w-[32rem] text-sm leading-relaxed text-[#f2f3ed]/55 sm:text-[0.95rem]">
                  {description}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link href="/contact" className="btn btn-lime btn-lg">
                    Start a project
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="btn btn-invert btn-lg"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center justify-between gap-6 lg:col-span-4 lg:flex-col lg:items-end">
                <CircularBadge
                  text="Available for select projects · Lisbon · 2027 ·"
                  className="[&_svg]:text-[#f2f3ed]"
                />
                <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-[#f2f3ed]/40 lg:text-right">
                  {siteConfig.availability.note}
                  <br />
                  {siteConfig.engagement.responseTime}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
