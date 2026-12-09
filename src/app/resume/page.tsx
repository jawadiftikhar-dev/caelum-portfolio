import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  experience,
  education,
  certifications,
  speaking,
} from "@/data/experience";
import { PageHero } from "@/components/ui/page-hero";
import { ResumeActions } from "@/components/resume/resume-actions";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "The one-page professional résumé of Elias Caelum — design engineer and creative developer in Lisbon. Download the A4 PDF or print the page exactly as it appears.",
  alternates: { canonical: "/resume" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Résumé — Elias Caelum",
    description:
      "The one-page professional résumé of design engineer and creative developer Elias Caelum.",
    url: "/resume",
    images: [ogImage],
  },
};

const selectedWork = [
  { title: "Meridian", detail: "Wealth platform · Product & system" },
  { title: "Terra", detail: "Regenerative travel · Brand & web" },
  { title: "Motive", detail: "Fleet operations · Product & mobile" },
  { title: "Forma", detail: "Architecture studio · Editorial web" },
  { title: "Aster", detail: "Digital health · Product strategy" },
  { title: "Nocturne", detail: "Record label · Identity & web" },
];

const skillGroups = [
  {
    title: "Design",
    items:
      "Product strategy, information architecture, interaction, design systems, typography",
  },
  {
    title: "Engineering",
    items:
      "React, Next.js, TypeScript, Tailwind CSS, Framer Motion, accessibility, performance",
  },
  {
    title: "Brand",
    items:
      "Identity, art direction, editorial systems, motion, photography direction",
  },
  {
    title: "Working",
    items:
      "Facilitation, writing, mentoring, design critique, direct client partnership",
  },
];

const languages = [
  { name: "Portuguese", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Spanish", level: "Conversational" },
];

export default function ResumePage() {
  return (
    <>
      <ToastViewport />
      <div className="no-print">
        <PageHero
          eyebrow="Profile / Curriculum vitae"
          title={
            <>
              The concise
              <br /> <em className="italic">version.</em>
            </>
          }
          intro="A decade of product design and engineering, edited down to one considered A4 page. What you see here is exactly what prints and exactly what the PDF contains."
          breadcrumb={[{ label: "Résumé" }]}
          meta={[
            { label: "Updated", value: siteConfig.legal.lastUpdated },
            { label: "Format", value: "A4 · one page" },
            { label: "Availability", value: "Booking from Feb 2027" },
            { label: "Location", value: "Lisbon / Remote" },
          ]}
        />
      </div>

      <section className="no-print pb-8">
        <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
            Updated {siteConfig.legal.lastUpdated} · Ref. EC-2026-12
          </p>
          <ResumeActions />
        </div>
      </section>

      <section className="resume-stage pb-24 print:pb-0">
        <div className="shell">
          <div className="resume-sheet-frame">
            <article
              className="resume-sheet"
              aria-label="Résumé of Elias Caelum"
            >
              <div className="resume-sheet-inner">
                <header className="resume-header">
                  <div>
                    <p className="resume-kicker">Curriculum vitae · 2026</p>
                    <h1 className="resume-name">Elias Caelum</h1>
                    <p className="resume-role">
                      Design engineer &amp; creative developer
                    </p>
                  </div>
                  <div className="resume-contact">
                    <p>Lisbon, Portugal · Remote</p>
                    <p>{siteConfig.email}</p>
                    <p>eliascaelum.com</p>
                    <p>linkedin.com/in/eliascaelum</p>
                  </div>
                </header>

                <div className="resume-body">
                  <div className="resume-main">
                    <section className="resume-section">
                      <h2 className="resume-section-label">Profile</h2>
                      <p className="resume-copy">
                        Independent design engineer working at the seam between
                        product design and front-end development. Ten years of
                        designing and building digital products for founders,
                        product teams and cultural institutions across Europe.
                        Comfortable leading a project end to end or joining a
                        team to raise the bar on a specific piece of work.
                      </p>
                    </section>

                    <section className="resume-section">
                      <h2 className="resume-section-label">Experience</h2>
                      <div className="resume-roles">
                        {experience.map((role) => (
                          <article key={role.company} className="resume-role-item">
                            <div className="resume-role-head">
                              <h3 className="resume-role-title">
                                {role.role} — {role.company}
                              </h3>
                              <span className="resume-role-period">
                                {role.period}
                              </span>
                            </div>
                            <p className="resume-role-meta">
                              {role.location} · {role.type}
                            </p>
                            <p className="resume-role-summary">
                              {role.summary}
                            </p>
                            <ul className="resume-highlights">
                              {role.highlights.slice(0, 2).map((highlight) => (
                                <li key={highlight} className="resume-highlight">
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </article>
                        ))}
                      </div>
                    </section>

                    <section className="resume-section">
                      <h2 className="resume-section-label">Selected work</h2>
                      <div className="resume-work-grid">
                        {selectedWork.map((project) => (
                          <div key={project.title} className="resume-work-item">
                            <p className="resume-work-title">{project.title}</p>
                            <p className="resume-work-detail">{project.detail}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="resume-section">
                      <h2 className="resume-section-label">Approach</h2>
                      <p className="resume-copy">
                        Small, direct partnerships. Strategy and structure first,
                        then interface and production code in parallel — fewer
                        handoffs, faster decisions and a final product that still
                        looks like the idea we started with.
                      </p>
                    </section>

                    <section className="resume-section">
                      <h2 className="resume-section-label">Selected clients</h2>
                      <p className="resume-clients">
                        Meridian Capital · Terra Collective · Motive Mobility ·
                        Forma Arquitetos · Aster Health · Nocturne Records
                      </p>
                    </section>
                  </div>

                  <aside className="resume-side">
                    <section className="resume-section resume-side-section">
                      <h2 className="resume-section-label">Core skills</h2>
                      <div className="resume-side-groups">
                        {skillGroups.map((group) => (
                          <div key={group.title} className="resume-side-group">
                            <p className="resume-side-title">{group.title}</p>
                            <p className="resume-side-copy">{group.items}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="resume-section resume-side-section">
                      <h2 className="resume-section-label">Education</h2>
                      {education.map((item) => (
                        <div key={item.title} className="resume-education">
                          <p className="resume-education-title">{item.title}</p>
                          <p className="resume-education-meta">
                            {item.institution}
                          </p>
                          <p className="resume-education-meta">
                            {item.period} · {item.distinction}
                          </p>
                        </div>
                      ))}
                    </section>

                    <section className="resume-section resume-side-section">
                      <h2 className="resume-section-label">Certifications</h2>
                      <ul className="resume-list">
                        {certifications.slice(0, 4).map((cert) => (
                          <li key={cert.title}>
                            {cert.title} — {cert.issuer}, {cert.year}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="resume-section resume-side-section">
                      <h2 className="resume-section-label">Speaking</h2>
                      <ul className="resume-list">
                        {speaking.slice(0, 3).map((talk) => (
                          <li key={talk.title}>
                            {talk.title} — {talk.venue}, {talk.year}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="resume-section resume-side-section">
                      <h2 className="resume-section-label">Languages</h2>
                      <ul className="resume-list resume-language-list">
                        {languages.map((language) => (
                          <li key={language.name}>
                            <span>{language.name}</span>
                            <span>{language.level}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <div className="resume-availability">
                      <span className="resume-availability-dot" />
                      <div>
                        <p className="resume-availability-title">
                          Available for select projects
                        </p>
                        <p className="resume-availability-copy">
                          Booking new engagements from February 2027.
                        </p>
                      </div>
                    </div>
                  </aside>
                </div>

                <footer className="resume-footer">
                  <p>Elias Caelum · Design engineer · Lisbon</p>
                  <p>References available on request</p>
                </footer>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="newsletter" className="no-print border-t border-line bg-surface/40">
        <div className="shell section-pad-sm grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">
              <span className="dot" />
              Stay in touch
            </p>
            <h2 className="mt-4 text-heading-sm">
              A letter every month or two.
            </h2>
            <p className="mt-3 max-w-[30rem] text-sm leading-relaxed text-ink-soft">
              Notes on design, engineering and the work in between — plus the
              occasional new case study. Written by a person, not a content
              calendar.
            </p>
            <div className="mt-5 max-w-[26rem]">
              <NewsletterForm />
            </div>
          </div>
          <div className="flex items-end justify-start lg:col-span-5 lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 text-sm font-medium"
            >
              <span className="link-line">Or start a conversation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
