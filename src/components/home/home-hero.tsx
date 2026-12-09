import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { Mark } from "@/components/brand/mark";
import { LocalTime } from "@/components/layout/local-time";
import { HeroEffects } from "@/components/home/hero-effects";
import { ResponsiveImage } from "@/components/ui/responsive-image";

type HeroProject = {
  slug: string;
  title: string;
  cover: { src: string; alt: string };
};

type HeroStat = {
  value: number;
  suffix: string;
  label: string;
};

export function HomeHero({ project, stats, intro }: { project: HeroProject; stats: readonly HeroStat[]; intro: string }) {
  const projectA = project;

  return (
    <section
      data-hero
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
      aria-labelledby="hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4] grid-lines [mask-image:radial-gradient(ellipse_72%_65%_at_58%_35%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[24rem] w-[24rem] rounded-full border border-line"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-40 h-[14rem] w-[14rem] rounded-full border border-line"
      />

      <div className="shell relative">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="availability-pill">
              <span className="availability-dot" />
              Available for select projects
            </span>
            <span className="label-text hidden sm:inline">
              Lisbon, PT · 38.7223° N
            </span>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <span className="label-text">
              <LocalTime label="Studio" />
            </span>
            <Mark className="h-2.5 w-2.5 text-accent" />
            <span className="label-text">Independent since 2022</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-12 items-center gap-y-14 sm:mt-14 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow mb-5">
              <span className="dot" />
              Design engineer / creative developer
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.2rem,8.3vw,9rem)] font-semibold leading-[0.83] tracking-[-0.06em]"
            >
              <span className="block whitespace-nowrap">I design</span>
              <span className="block whitespace-nowrap font-serif font-normal italic tracking-[-0.035em] text-accent">
                interfaces
              </span>
              <span className="block whitespace-nowrap">with a pulse.</span>
            </h1>

            <div className="mt-8 max-w-[35rem] border-t border-line pt-6 sm:mt-10">
              <p className="text-[1rem] leading-[1.65] text-ink-soft sm:text-[1.08rem]">
                {intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/work" prefetch={false} className="btn btn-primary btn-lg">
                  Explore selected work
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
                <Link href="/contact" prefetch={false} className="btn btn-outline btn-lg">
                  Start a project
                </Link>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div
              data-hero-frame
              className="hero-frame relative ml-auto grid w-full max-w-[31rem] grid-cols-12 gap-2"
            >
              <div className="col-span-7 relative aspect-[3/4] overflow-hidden rounded-[0.35rem] border border-line bg-elevated">
                <ResponsiveImage
                  src="/images/portrait.jpg"
                  alt="Portrait of Elias Caelum in a black turtleneck"
                  priority
                  widths={[400, 800, 1200]}
                  fallbackWidth={800}
                  sizes="(max-width: 1024px) 45vw, 19rem"
                  className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/55 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 text-white">
                  <div>
                    <p className="font-display text-base leading-none tracking-[-0.03em]">
                      Elias Caelum
                    </p>
                    <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-white/60">
                      Lisbon / 2026
                    </p>
                  </div>
                  <span className="font-mono text-[0.5rem] text-white/45">01</span>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2 pt-12">
                <Link
                  href={`/work/${projectA.slug}`}
                  prefetch={false}
                  className="group relative aspect-square overflow-hidden rounded-[0.35rem] border border-line bg-elevated"
                  data-cursor-label="View"
                >
                  <ResponsiveImage
                    src={projectA.cover.src}
                    alt={projectA.cover.alt}
                    sizes="(max-width: 1024px) 22vw, 9rem"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-2.5 text-white">
                    <span className="font-mono text-[0.45rem] uppercase tracking-[0.08em]">
                      Work / 02
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-lime" strokeWidth={1.8} />
                  </div>
                </Link>

                <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-[0.35rem] bg-accent p-3 text-accent-contrast">
                  <Mark className="h-7 w-7 text-lime" />
                  <div>
                    <p className="font-display text-[1.05rem] leading-[0.95] tracking-[-0.04em]">
                      Open for
                      <br />
                      select work.
                    </p>
                    <p className="mt-2 font-mono text-[0.45rem] uppercase leading-relaxed tracking-[0.1em]">
                      2027 / Two slots
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="ml-auto mt-3 flex w-full max-w-[31rem] items-center justify-between border-t border-line pt-3">
              <span className="label-text">Portrait / studio</span>
              <span className="flex items-center gap-2 label-text">
                Selected work
                <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
                <Link
                  href={`/work/${projectA.slug}`}
                  prefetch={false}
                  className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                >
                  {projectA.title}
                </Link>
              </span>
            </div>
            </div>
          </div>

        <div className="mt-14 grid gap-8 border-t border-line py-7 sm:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="grid grid-cols-3 gap-4 lg:col-span-7 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="stat-value">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-6 lg:col-span-5 lg:justify-end">
            <p className="max-w-[16rem] text-[0.8rem] leading-relaxed text-ink-soft">
              A small independent studio for product design, brand and the
              front-end that carries it.
            </p>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.2rem] border border-line text-muted">
              <ArrowDown className="h-4 w-4" strokeWidth={1.4} />
            </span>
          </div>
        </div>
      </div>
      <HeroEffects />
    </section>
  );
}
