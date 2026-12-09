import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Quote,
} from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { getTestimonialForProject } from "@/data/testimonials";
import { absoluteUrl } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { ProjectGallery } from "@/components/work/project-gallery";
import { ContactCta } from "@/components/sections/contact-cta";
import { ResponsiveImage } from "@/components/ui/responsive-image";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.seoDescription,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.cover.src,
          width: 1800,
          height: 1200,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle}`,
      description: project.seoDescription,
      images: [project.cover.src],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const testimonial = getTestimonialForProject(project.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.title} — ${project.subtitle}`,
    description: project.seoDescription,
    url: absoluteUrl(`/work/${project.slug}`),
    dateCreated: project.year,
    creator: {
      "@type": "Person",
      name: "Elias Caelum",
      url: absoluteUrl("/"),
    },
    image: absoluteUrl(project.cover.src),
    about: project.industry,
    keywords: [...project.categories, ...project.stack].join(", "),
  };

  return (
    <article>
      <header className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-accent/[0.06] blur-[80px]"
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
                <li className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                  <Link href="/work" className="transition-colors hover:text-ink">
                    Work
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                  <span className="text-ink-soft">{project.title}</span>
                </li>
              </ol>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Reveal delay={0.05}>
                <div className="flex flex-wrap items-center gap-2">
                  {project.categories.map((category) => (
                    <span key={category} className="chip">
                      {category}
                    </span>
                  ))}
                  <span className="chip border-transparent text-muted">
                    {project.industry} · {project.year}
                  </span>
                </div>
                <h1 className="mt-5 font-display text-[clamp(4rem,10vw,10rem)] font-semibold leading-[0.8] tracking-[-0.06em]">
                  {project.title}
                  <span className="text-accent">.</span>
                </h1>
                <p className="mt-5 max-w-[42rem] font-serif text-[clamp(1.6rem,3.2vw,2.8rem)] italic leading-[1.08] tracking-[-0.025em] text-ink-soft">
                  {project.subtitle}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-3">
              <dl className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-4 lg:mt-0">
                <div>
                  <dt className="label-text">Client</dt>
                  <dd className="mt-1.5 text-[0.85rem]">{project.client}</dd>
                </div>
                <div>
                  <dt className="label-text">Year</dt>
                  <dd className="mt-1.5 text-[0.85rem]">{project.year}</dd>
                </div>
                <div>
                  <dt className="label-text">Role</dt>
                  <dd className="mt-1.5 text-[0.85rem] leading-snug">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="label-text">Timeline</dt>
                  <dd className="mt-1.5 text-[0.85rem]">{project.timeline}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="shell mt-10 sm:mt-14">
          <Reveal delay={0.05}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[0.35rem] border border-line bg-[#d9ddd5] sm:aspect-[16/9] lg:aspect-[16/8]">
              <ResponsiveImage
                src={project.cover.src}
                alt={project.cover.alt}
                priority
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/60 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 text-white sm:p-6">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/70">
                  Case {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/70">
                  {project.client} — {project.year}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <nav
        aria-label="Case study sections"
        className="sticky top-[68px] z-30 mt-10 border-y border-line bg-paper/85 backdrop-blur-xl sm:top-[76px]"
      >
        <div className="shell flex items-center gap-5 overflow-x-auto py-3">
          <Link
            href="/work"
            className="flex shrink-0 items-center gap-2 border-r border-line pr-5 text-[0.7rem] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3 w-3" strokeWidth={1.6} />
            All work
          </Link>
          {[
            { label: "Overview", href: "#overview" },
            { label: "Challenge", href: "#challenge" },
            { label: "Approach", href: "#approach" },
            { label: "Outcome", href: "#outcome" },
            { label: "Gallery", href: "#gallery" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <span className="ml-auto hidden shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted lg:inline">
            {project.year} / {String(currentIndex + 1).padStart(2, "0")} of{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </nav>

      <section id="overview" className="section-pad">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <dl className="space-y-4 border-t border-line pt-5">
                  <div>
                    <dt className="label-text">Client</dt>
                    <dd className="mt-1 text-[0.85rem]">{project.client}</dd>
                  </div>
                  <div>
                    <dt className="label-text">Role</dt>
                    <dd className="mt-1 text-[0.85rem] leading-snug">
                      {project.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="label-text">Team</dt>
                    <dd className="mt-1 text-[0.85rem]">{project.team}</dd>
                  </div>
                  <div>
                    <dt className="label-text">Timeline</dt>
                    <dd className="mt-1 text-[0.85rem]">{project.timeline}</dd>
                  </div>
                </dl>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="label-text">Scope</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.scope.map((item) => (
                      <span key={item} className="tag !text-[0.7rem]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="label-text">Stack</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="btn btn-outline mt-6 w-full !text-[0.72rem]"
                >
                  Discuss a similar project
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  Overview
                </p>
                <p className="mt-6 font-serif text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.12] tracking-[-0.025em]">
                  {project.intro}
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-10 grid grid-cols-3 gap-4 border-y border-line py-7">
                  {project.results.map((result) => (
                    <div key={result.label}>
                      <p className="font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-none tracking-[-0.055em] text-ink">
                        {result.value}
                      </p>
                      <p className="mt-2 max-w-[9rem] font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                        {result.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <div id="challenge" className="mt-14">
                <Reveal>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.6rem] tracking-[0.12em] text-accent">
                      01
                    </span>
                    <h2 className="text-heading-sm">The challenge</h2>
                  </div>
                  <div className="mt-6 space-y-4">
                    {project.story.challenge.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 28)}
                        className="text-[0.98rem] leading-[1.78] text-ink-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>

              <div id="approach" className="mt-16">
                <Reveal>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.6rem] tracking-[0.12em] text-accent">
                      02
                    </span>
                    <h2 className="text-heading-sm">The approach</h2>
                  </div>
                </Reveal>
                <div className="mt-6">
                  {project.story.approach.map((section, index) => (
                    <Reveal key={section.title} delay={index * 0.04}>
                      <div className="grid gap-3 border-t border-line py-6 sm:grid-cols-12">
                        <div className="sm:col-span-4">
                          <span className="font-mono text-[0.55rem] text-muted">
                            0{index + 1}
                          </span>
                          <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-tight tracking-[-0.04em]">
                            {section.title}
                          </h3>
                        </div>
                        <p className="text-[0.92rem] leading-[1.75] text-ink-soft sm:col-span-8">
                          {section.body}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="mt-16">
                <Reveal>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.6rem] tracking-[0.12em] text-accent">
                      03
                    </span>
                    <h2 className="text-heading-sm">The solution</h2>
                  </div>
                  <div className="mt-6 space-y-4">
                    {project.story.solution.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 28)}
                        className="text-[0.98rem] leading-[1.78] text-ink-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>

              <div id="outcome" className="mt-16">
                <Reveal>
                  <div className="rounded-[0.35rem] border border-line bg-surface/60 p-6 sm:p-8">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6rem] tracking-[0.12em] text-accent">
                        04
                      </span>
                      <h2 className="text-heading-sm">The outcome</h2>
                    </div>
                    <p className="mt-5 text-[0.98rem] leading-[1.78] text-ink-soft">
                      {project.story.outcome}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {testimonial ? (
        <section className="border-y border-line bg-surface/45">
          <div className="shell section-pad-sm">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <Quote className="h-8 w-8 text-accent" strokeWidth={1.1} />
                  <p className="mt-5 label-text">In their words</p>
                </div>
                <figure className="lg:col-span-9">
                  <blockquote className="max-w-[58rem] font-serif text-[clamp(1.8rem,3.5vw,3.3rem)] leading-[1.1] tracking-[-0.03em]">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-sm font-medium">{testimonial.name}</span>
                    <span className="h-3 w-px bg-line-strong" />
                    <span className="text-[0.8rem] text-muted">
                      {testimonial.role}, {testimonial.company}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section id="gallery" className="section-pad">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" />
                Inside the work
              </p>
              <h2 className="mt-5 text-heading">
                The details,
                <br /> up <em className="italic">close.</em>
              </h2>
            </Reveal>
            <p className="max-w-[24rem] text-right text-[0.8rem] leading-relaxed text-muted">
              Selected plates from the project. Click any artwork to open the
              full view.
            </p>
          </div>
          <div className="mt-10 lg:mt-14">
            <ProjectGallery title={project.title} images={project.gallery} />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group grid gap-6 py-10 sm:py-14 lg:grid-cols-12 lg:items-center"
            data-cursor-label="Next"
          >
            <div className="lg:col-span-7">
              <p className="eyebrow">
                <span className="dot" />
                Next project
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] transition-colors group-hover:text-accent">
                {nextProject.title}
              </h2>
              <p className="mt-3 max-w-[30rem] text-[0.9rem] text-ink-soft">
                {nextProject.subtitle}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                Read the case study
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[0.35rem] border border-line bg-[#d9ddd5]">
                <ResponsiveImage
                  src={nextProject.cover.src}
                  alt={nextProject.cover.alt}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Link>
        </div>
      </section>

      <ContactCta
        eyebrow="A project of your own"
        title="Let's make the next one together."
        description="If this kind of thinking fits what you’re building, I’d love to hear about it. Early conversations are free and useful."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </article>
  );
}
