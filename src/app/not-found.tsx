import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page seems to have wandered off.",
  robots: { index: false, follow: false },
};

const suggestions = [
  { label: "Selected work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 grid-lines [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/70"
      />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">
              <span className="dot" />
              Error 404 / Page not found
            </p>
            <div className="mt-4 flex items-end gap-4">
              <p className="font-display text-[clamp(8rem,26vw,22rem)] font-semibold leading-[0.66] tracking-[-0.09em]">
                4<span className="italic text-accent">0</span>4
              </p>
            </div>
            <h1 className="mt-8 max-w-[38rem] font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.045em]">
              This page took a different route.
            </h1>
            <p className="mt-4 max-w-[30rem] text-sm leading-relaxed text-ink-soft">
              The link may be old, mistyped or simply ahead of its time. The
              good stuff is still close by.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-primary">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                Back home
              </Link>
              <Link href="/work" className="btn btn-outline">
                See the work
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-[0.35rem] border border-line bg-surface/70 p-5 backdrop-blur-sm">
              <p className="label-text">Try one of these</p>
              <ul className="mt-3 divide-y divide-line">
                {suggestions.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-4 py-3 text-[0.88rem]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.55rem] text-muted">
                          0{index + 1}
                        </span>
                        <span className="transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
