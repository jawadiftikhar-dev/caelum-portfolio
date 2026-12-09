import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ProjectCard } from "@/components/cards/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — Elias Caelum`,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
      type: "website",
      images: [ogImage],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const currentIndex = services.findIndex((item) => item.slug === service.slug);
  const previous =
    services[(currentIndex - 1 + services.length) % services.length];
  const next = services[(currentIndex + 1) % services.length];
  const related = projects
    .filter((project) =>
      project.categories.some((category) =>
        service.relatedCategories.includes(category),
      ),
    )
    .slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "Person",
      name: "Elias Caelum",
      url: absoluteUrl("/"),
    },
    areaServed: "Worldwide",
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Founders, product teams and independent brands",
    },
  };

  return (
    <>
      <PageHero
        eyebrow={`Services / ${service.number}`}
        title={service.title}
        intro={service.tagline}
        breadcrumb={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        aside={
          <div className="rounded-[0.35rem] border border-line bg-surface/50 p-5">
            <div className="flex items-center justify-between">
              <ServiceIcon name={service.icon} className="h-5 w-5 text-accent" />
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                {service.number} / 04
              </span>
            </div>
            <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">Timeline</dt>
                <dd className="text-right text-ink">{service.timeline}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">Engagement</dt>
                <dd className="max-w-[12rem] text-right text-ink">
                  {service.engagement}
                </dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-line pt-4">
              <p className="label-text">Best for</p>
              <ul className="mt-3 space-y-2">
                {service.bestFor.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[0.78rem] leading-snug text-ink-soft"
                  >
                    <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="btn btn-primary mt-5 w-full !text-[0.75rem]"
            >
              Discuss a project
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      />

      <section className="pb-12">
        <div className="shell">
          <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  The work
                </p>
                <h2 className="mt-5 text-heading-sm">
                  What this
                  <br /> actually <em className="italic">looks like.</em>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={0.06}>
                {service.intro.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="mb-5 max-w-[44rem] text-[1rem] leading-[1.78] text-ink-soft last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-9 grid gap-3 border-t border-line pt-7 sm:grid-cols-2">
                  {service.outcomes.map((outcome) => (
                    <div key={outcome} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Check className="h-3 w-3" strokeWidth={2} />
                      </span>
                      <p className="text-[0.85rem] leading-relaxed text-ink-soft">
                        {outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40">
        <div className="shell section-pad">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow">
                <span className="dot" />
                02 / What you get
              </p>
              <h2 className="mt-5 text-heading">
                Deliverables, not
                <br /> <em className="italic">delusions.</em>
              </h2>
            </Reveal>
            <p className="max-w-[24rem] text-sm leading-relaxed text-ink-soft">
              The exact mix flexes with the project. These are the pieces most
              engagements include.
            </p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[0.35rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((deliverable, index) => (
              <Reveal key={deliverable.title} delay={index * 0.04}>
                <div className="group h-full bg-paper p-5 transition-colors hover:bg-elevated/40 sm:p-6">
                  <p className="font-mono text-[0.58rem] tracking-[0.1em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-6 font-display text-[1.35rem] font-medium leading-tight tracking-[-0.04em]">
                    {deliverable.title}
                  </h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">
                    {deliverable.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  03 / The method
                </p>
                <h2 className="mt-5 text-heading">
                  Four moves,
                  <br /> <em className="italic">no mystery.</em>
                </h2>
                <p className="mt-6 max-w-[22rem] text-sm leading-relaxed text-ink-soft">
                  A flexible shape that keeps decisions visible and momentum
                  honest. We adjust the tempo, never the clarity.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              {service.process.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.05}>
                  <div className="group grid grid-cols-12 gap-4 border-t border-line py-7 last:border-b">
                    <span className="col-span-2 font-mono text-[0.62rem] tracking-[0.1em] text-accent sm:col-span-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="col-span-10 font-display text-[1.45rem] font-medium leading-none tracking-[-0.04em] sm:col-span-3">
                      {step.title}
                    </h3>
                    <p className="col-span-10 col-start-3 max-w-[31rem] text-[0.87rem] leading-relaxed text-ink-soft sm:col-span-8 sm:col-start-5">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-y border-line bg-surface/35">
          <div className="shell section-pad">
            <div className="flex items-end justify-between gap-6">
              <Reveal>
                <p className="eyebrow">
                  <span className="dot" />
                  Related work
                </p>
                <h2 className="mt-5 text-heading">
                  In <em className="italic">practice.</em>
                </h2>
              </Reveal>
              <Link
                href="/work"
                className="group hidden items-center gap-2 text-sm font-medium sm:flex"
              >
                <span className="link-line">All work</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
              {related.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.06}>
                  <ProjectCard project={project} artworkClassName="aspect-[4/3]" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad-sm">
        <div className="shell flex flex-col justify-between gap-6 border-t border-line pt-6 sm:flex-row sm:items-center">
          <Link
            href={`/services/${previous.slug}`}
            className="group flex items-center gap-3"
          >
            <span className="icon-btn h-9 w-9">
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.4} />
            </span>
            <span>
              <span className="label-text block">Previous</span>
              <span className="mt-0.5 block text-sm font-medium transition-colors group-hover:text-accent">
                {previous.title}
              </span>
            </span>
          </Link>
          <Link
            href={`/services/${next.slug}`}
            className="group flex items-center gap-3 text-right sm:flex-row-reverse"
          >
            <span className="icon-btn h-9 w-9">
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
            </span>
            <span>
              <span className="label-text block">Next service</span>
              <span className="mt-0.5 block text-sm font-medium transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </span>
          </Link>
        </div>
      </section>

      <ContactCta
        eyebrow={`Start with ${service.title.toLowerCase()}`}
        title="A good project begins with a clear question."
        description="Bring the messy version. We’ll find the shape together and decide whether I’m the right person to make it."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
