import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  subsections?: { title: string; paragraphs: string[]; list?: string[] }[];
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  breadcrumb,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  sections: LegalSection[];
  breadcrumb: { label: string }[];
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        breadcrumb={breadcrumb}
        meta={[
          { label: "Last updated", value: siteConfig.legal.lastUpdated },
          { label: "Applies to", value: "eliascaelum.com" },
          { label: "Contact", value: siteConfig.email },
          { label: "Jurisdiction", value: "Portugal / EU" },
        ]}
      />

      <section className="pb-24">
        <div className="shell">
          <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="label-text">Contents</p>
                <nav aria-label="On this page" className="mt-4">
                  <ol className="space-y-2.5">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-baseline gap-3 text-[0.78rem] text-muted transition-colors hover:text-ink"
                        >
                          <span className="font-mono text-[0.55rem]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-line-strong">
                            {section.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="mt-8 border-t border-line pt-4">
                  <p className="text-[0.75rem] leading-relaxed text-muted">
                    Questions about this page?{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="underline decoration-line underline-offset-2 hover:text-ink"
                    >
                      Email me directly
                    </a>
                    .
                  </p>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <div className="prose-legal max-w-[44rem]">
                  {sections.map((section) => (
                    <section key={section.id} id={section.id}>
                      <h2>{section.title}</h2>
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph.slice(0, 34)}>{paragraph}</p>
                      ))}
                      {section.list ? (
                        <ul>
                          {section.list.map((item) => (
                            <li key={item.slice(0, 40)}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      {section.subsections?.map((subsection) => (
                        <div key={subsection.title}>
                          <h3>{subsection.title}</h3>
                          {subsection.paragraphs.map((paragraph) => (
                            <p key={paragraph.slice(0, 34)}>{paragraph}</p>
                          ))}
                          {subsection.list ? (
                            <ul>
                              {subsection.list.map((item) => (
                                <li key={item.slice(0, 40)}>{item}</li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ))}
                    </section>
                  ))}
                </div>
              </Reveal>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                  Last reviewed {siteConfig.legal.lastUpdated}
                </p>
                <Link
                  href="/contact"
                  className="text-[0.78rem] underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                >
                  Contact Elias
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
