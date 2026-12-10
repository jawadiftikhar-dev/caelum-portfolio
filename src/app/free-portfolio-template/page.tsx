import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Check,
  Code2,
  Download,
  FileText,
  Gauge,
  GitBranch,
  Layers,
  Search,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { absoluteUrl } from "@/lib/utils";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Free Next.js Portfolio Template — Caelum",
  },
  description:
    "Download Caelum, a free Next.js portfolio template for designers and developers. TypeScript, Tailwind CSS, a one-page résumé, SEO, accessible components and a GitHub Pages deploy workflow.",
  keywords: [
    "free portfolio template",
    "free portfolio website",
    "free portfolio website template",
    "download portfolio website",
    "Next.js portfolio template",
    "React portfolio template",
    "designer portfolio template",
    "developer portfolio template",
    "free portfolio theme",
    "Tailwind CSS portfolio",
    "free website template",
    "open source portfolio",
    "GitHub Pages portfolio",
  ],
  alternates: { canonical: "/free-portfolio-template" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Free Next.js Portfolio Template — Caelum",
    description:
      "A free, production-ready Next.js portfolio template with a one-page A4 résumé, SEO and GitHub Pages deployment.",
    url: "/free-portfolio-template",
    images: [ogImage],
  },
};

const features = [
  {
    icon: Layers,
    title: "A complete portfolio website",
    body: "Home, work, six case studies, services, journal, profile, contact, legal pages and a custom 404 — 40+ static pages in total.",
  },
  {
    icon: FileText,
    title: "One-page A4 résumé",
    body: "A true print-first résumé with a matching PDF pipeline. Screen, print and download all use the same one-page layout.",
  },
  {
    icon: Search,
    title: "Search that stays out of the way",
    body: "A dedicated, keyboard-first search page. The homepage ships no search UI or index until you actually need it.",
  },
  {
    icon: Gauge,
    title: "Server-first performance",
    body: "Static HTML for the portfolio, no hydrated app islands on the homepage, responsive WebP images and content-visibility for long pages.",
  },
  {
    icon: Accessibility,
    title: "Accessible by default",
    body: "Semantic landmarks, visible focus states, keyboard paths, reduced-motion support and tested contrast.",
  },
  {
    icon: Code2,
    title: "SEO built in",
    body: "Canonical URLs, Open Graph, Twitter cards, JSON-LD, sitemap, robots, RSS, manifest and a deploy-aware base path.",
  },
];

const stack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "Framer Motion",
  "React Hook Form",
  "Zod",
  "next/font",
  "sharp",
  "GitHub Actions",
];

const steps = [
  {
    number: "01",
    title: "Download or clone",
    body: "Take the ZIP or clone the public repository. The sample content is fictional and clearly labelled, so you can replace it safely.",
    code: "git clone https://github.com/jawadiftikhar-dev/caelum-portfolio.git",
  },
  {
    number: "02",
    title: "Make it yours",
    body: "Edit the central data files, swap the photography and update the metadata. The README maps every content file.",
    code: "npm install && npm run dev",
  },
  {
    number: "03",
    title: "Publish anywhere",
    body: "Deploy the normal Next.js build, or use the included static export workflow for GitHub Pages.",
    code: "npm run build",
  },
];

const guarantees = [
  "No paid services or licence-gated dependencies",
  "GitHub Pages workflow included",
  "One A4 résumé page, verified",
  "Search, menu and forms work on static hosting",
  "Sample content is clearly marked fictional",
  "Free to use and adapt under the MIT licence",
];

const faqs = [
  {
    question: "Is this portfolio template really free?",
    answer:
      "Yes. The source code is released under the MIT licence and the full project is available on GitHub. You can download the ZIP, clone the repository and use it for your own portfolio without paying for the template.",
  },
  {
    question: "Can I use it for a personal or commercial portfolio?",
    answer:
      "Yes. The MIT licence allows personal and commercial use, modification and redistribution of the code. Replace the fictional sample content, and check the separate licences for the sample photography and fonts before publishing.",
  },
  {
    question: "What do I need to run the Next.js portfolio template?",
    answer:
      "You need Node.js 20 or newer and npm. Run npm install, then npm run dev to start the local site. Use npm run build for a production build, or npm run build:static for the included GitHub Pages export.",
  },
  {
    question: "Can I remove the fictional name, projects and testimonials?",
    answer:
      "Yes. All sample content lives in the src/data folder, with page metadata in src/app. The README maps every file, including projects, services, posts, experience, testimonials, FAQs and navigation.",
  },
  {
    question: "Does the template work on GitHub Pages and a custom domain?",
    answer:
      "Yes. The project includes a GitHub Actions Pages workflow, base-path support and a static export that removes server-only routes. The README includes the CNAME and custom-domain steps for a subdomain.",
  },
  {
    question: "Can you customize this template or build a full website for me?",
    answer:
      "Yes. I take on custom portfolio builds, premium redesigns and full websites with CMS, forms, booking, payments, analytics and other integrations. Contact me at jawadiftikhar.com, by email at hello@jawadiftikhar.com or on WhatsApp at +92 307 6987496.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Caelum Portfolio Template",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      description:
        "A free Next.js portfolio website template for designers and developers, built with TypeScript, Tailwind CSS and a static GitHub Pages workflow.",
      url: absoluteUrl("/free-portfolio-template"),
      codeRepository: siteConfig.repository.url,
      downloadUrl: siteConfig.repository.download,
      programmingLanguage: ["TypeScript", "CSS"],
      isAccessibleForFree: true,
      license: "https://opensource.org/licenses/MIT",
      screenshot: absoluteUrl("/images/og.png"),
      featureList: [
        "Free Next.js portfolio template",
        "TypeScript and Tailwind CSS",
        "One-page A4 resume and PDF",
        "Search, filters and accessible menus",
        "SEO metadata, sitemap, robots and RSS",
        "GitHub Pages deployment workflow",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      author: {
        "@type": "Person",
        name: siteConfig.credits.name,
        url: siteConfig.credits.url,
      },
    },
    {
      "@type": "WebPage",
      name: "Free Next.js Portfolio Template — Caelum",
      url: absoluteUrl("/free-portfolio-template"),
      description:
        "Download a free, production-ready Next.js portfolio template with a one-page résumé, SEO and GitHub Pages deployment.",
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function FreePortfolioTemplatePage() {
  return (
    <>
      <PageHero
        eyebrow="Open source / Free download"
        title={
          <>
            A portfolio template
            <br /> with a <em className="italic">point of view.</em>
          </>
        }
        intro="Caelum is the complete portfolio website template you are looking at — free to download, inspect and make your own. Next.js, TypeScript, Tailwind CSS, a one-page A4 résumé, real SEO and a GitHub Pages workflow included."
        breadcrumb={[{ label: "Free portfolio template" }]}
        meta={[
          { label: "Price", value: "Free, forever" },
          { label: "Code licence", value: "MIT" },
          { label: "Stack", value: "Next.js 16 / React 19" },
          { label: "Deploy", value: "GitHub Pages ready" },
        ]}
      />

      <section className="pb-10">
        <div className="shell">
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <a
              href={siteConfig.repository.download}
              className="btn btn-primary btn-lg"
              download
            >
              <Download className="h-4 w-4" strokeWidth={1.6} />
              Download the template
            </a>
            <a
              href={siteConfig.repository.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-lg"
            >
              <GitBranch className="h-4 w-4" strokeWidth={1.6} />
              View the repository
            </a>
            <Link href="/" className="btn btn-ghost btn-lg">
              See the live demo
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-surface/40">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="eyebrow">
                <span className="dot" />
                What you get
              </p>
              <h2 className="mt-5 text-heading">
                Not a starter.
                <br />
                <em className="italic">A finished argument.</em>
              </h2>
              <p className="mt-5 max-w-[28rem] text-sm leading-relaxed text-ink-soft">
                Most free portfolio templates are a hero and three cards. This
                one is a full editorial system: case studies, writing, services,
                a printable CV and the technical foundation underneath.
              </p>
              <a
                href={siteConfig.repository.download}
                className="group mt-7 inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent"
              >
                <span className="link-line">Download the ZIP</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[0.35rem] border border-line bg-line sm:grid-cols-2 lg:col-span-8">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="bg-paper p-6 sm:p-7"
                  >
                    <Icon
                      className="h-5 w-5 text-accent"
                      strokeWidth={1.5}
                    />
                    <h3 className="mt-5 font-display text-[1.35rem] leading-none tracking-[-0.04em]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-soft">
                      {feature.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">
              <span className="dot" />
              Why it is different
            </p>
            <h2 className="mt-5 text-heading-sm">
              Built for the real web,
              <br /> not the demo.
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed text-ink-soft">
              The details that usually get skipped are the point: a one-page CV
              that actually prints as one page, search that loads only when
              opened, a sitemap that matches the deployment path, and a résumé
              PDF generated from the live page.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {guarantees.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-[0.3rem] border border-line p-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-lime text-ink">
                    <Check className="h-3 w-3" strokeWidth={2} />
                  </span>
                  <p className="text-[0.8rem] leading-relaxed text-ink-soft">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-line bg-surface/40">
        <div className="shell">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">
                <span className="dot" />
                Start here
              </p>
              <h2 className="mt-5 text-heading-sm">
                Three steps to your own.
              </h2>
            </div>
            <a
              href={siteConfig.repository.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent"
            >
              <span className="link-line">Open on GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[0.35rem] border border-line bg-line lg:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="bg-paper p-6 sm:p-8">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-accent">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] leading-none tracking-[-0.04em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-soft">
                  {step.body}
                </p>
                <code className="mt-5 block overflow-x-auto rounded-[0.2rem] border border-line bg-surface px-3 py-2 font-mono text-[0.62rem] text-ink-soft">
                  {step.code}
                </code>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">
              <span className="dot" />
              Free template FAQ
            </p>
            <h2 className="mt-5 text-heading-sm">
              Questions,
              <br /> answered.
            </h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed text-ink-soft">
              Everything you need to know before downloading the template,
              adapting it for your own portfolio, or hiring help to make it
              yours.
            </p>
          </div>

          <div className="border-y border-line lg:col-span-8">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-line py-5 last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[1.15rem] leading-tight tracking-[-0.025em] text-ink">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 font-mono text-lg leading-none text-accent transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-[42rem] text-[0.85rem] leading-relaxed text-ink-soft">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[0.4rem] bg-[#080b10] p-7 text-[#f2f3ed] sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10"
            />
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-lime">
              Free / MIT licensed code
            </p>
            <h2 className="mt-5 max-w-[46rem] font-display text-[clamp(2rem,4.5vw,4rem)] font-medium leading-[0.92] tracking-[-0.05em]">
              Take it, change it,
              <br />
              make it <span className="text-lime">yours.</span>
            </h2>
            <p className="mt-5 max-w-[38rem] text-sm leading-relaxed text-white/55">
              The code is free to use and adapt under the MIT licence. The
              fictional content, Unsplash photography and licensed fonts have
              their own terms — replace the content before you publish.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={siteConfig.repository.download}
                className="btn btn-lime"
                download
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
                Download the template
              </a>
              <a
                href={siteConfig.repository.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-invert"
              >
                GitHub repository
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>

            <div className="mt-9 border-t border-white/15 pt-7">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-lime">
                Need it customized?
              </p>
              <p className="mt-3 max-w-[38rem] text-sm leading-relaxed text-white/55">
                Want this design made yours, a full custom website, or a premium
                build with CMS, forms, booking, payments or other integrations?
                Hire the developer behind the template.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.82rem]">
                <a
                  href="https://www.jawadiftikhar.com#contact"
                  className="text-lime underline decoration-lime/30 underline-offset-4 transition-colors hover:text-white"
                >
                  Hire me
                </a>
                <a
                  href="mailto:hello@jawadiftikhar.com"
                  className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-lime"
                >
                  hello@jawadiftikhar.com
                </a>
                <a
                  href="https://wa.me/923076987496"
                  className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-lime"
                >
                  WhatsApp +92 307 6987496
                </a>
                <a
                  href="https://www.jawadiftikhar.com/projects"
                  className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-lime"
                >
                  All projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
