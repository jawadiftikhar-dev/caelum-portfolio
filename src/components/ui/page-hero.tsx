import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumb,
  meta,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumb: { label: string; href?: string }[];
  meta?: { label: string; value: string }[];
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-16 h-[26rem] w-[26rem] rounded-full bg-accent/[0.055] blur-3xl"
      />
      <div className="shell relative">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              {breadcrumb.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-ink-soft">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <p className="eyebrow mb-6">
                <span className="dot" />
                {eyebrow}
              </p>
              <h1 className="text-display-sm">{title}</h1>
              {intro ? (
                <p className="lead mt-8 max-w-[44rem]">{intro}</p>
              ) : null}
            </Reveal>
          </div>

          {aside || meta?.length ? (
            <div className="lg:col-span-4 lg:pl-8">
              <Reveal delay={0.15} className="h-full">
                {aside ?? (
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 lg:mt-2">
                    {meta?.map((item) => (
                      <div key={item.label}>
                        <dt className="label-text">{item.label}</dt>
                        <dd className="mt-2 text-sm text-ink">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Reveal>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
