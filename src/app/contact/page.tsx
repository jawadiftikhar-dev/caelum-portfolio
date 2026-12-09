import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { LocalTime } from "@/components/layout/local-time";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project conversation with Elias Caelum — independent design engineer in Lisbon. Product design, design engineering, brand and creative development.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Elias Caelum",
    description:
      "Tell me what you’re making. I reply to every genuine enquiry within two working days.",
    url: "/contact",
    images: [ogImage],
  },
};

const nextSteps = [
  {
    number: "01",
    title: "You send the context",
    body: "A short note is enough: what you’re making, why it matters now and what a good outcome looks like.",
  },
  {
    number: "02",
    title: "We have a conversation",
    body: "If it looks like a fit, I’ll suggest a 30-minute call. We’ll talk honestly about scope, timing and whether I’m the right person.",
  },
  {
    number: "03",
    title: "I send a clear proposal",
    body: "A short document with the approach, deliverables, timeline and a single fee. No surprises hiding in a spreadsheet.",
  },
];

export default function ContactPage() {
  return (
    <>
      <ToastViewport />
      <PageHero
        eyebrow="Contact / Start here"
        title={
          <>
            Tell me what
            <br /> you’re <em className="italic">making.</em>
          </>
        }
        intro="A project, a problem, a half-formed idea — all welcome. I read every enquiry myself and reply within two working days. The messy version is usually the most useful."
        breadcrumb={[{ label: "Contact" }]}
        meta={[
          { label: "Email", value: siteConfig.email },
          { label: "Based in", value: "Lisbon, Portugal" },
          { label: "Response", value: "Within 2 working days" },
          { label: "Availability", value: "Booking from Feb 2027" },
        ]}
      />

      <section className="pb-12">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <ContactForm />
            </Reveal>

            <div className="lg:col-span-5">
              <Reveal delay={0.06}>
                <div className="rounded-[0.35rem] border border-line bg-surface/60 p-6">
                  <p className="eyebrow">
                    <span className="dot" />
                    Direct lines
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-5 flex w-fit items-baseline gap-2 font-display text-[1.5rem] font-medium tracking-[-0.04em] transition-colors hover:text-accent sm:text-[1.65rem]"
                  >
                    {siteConfig.email}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.3} />
                  </a>
                  <div className="mt-4 space-y-2 text-[0.8rem] text-ink-soft">
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
                      {siteConfig.location.city}, {siteConfig.location.country}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
                      <LocalTime /> · {siteConfig.location.timezoneLabel}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {siteConfig.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-muted transition-colors hover:border-line-strong hover:text-ink"
                      >
                        {social.label}
                        <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={1.4} />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-4 rounded-[0.35rem] border border-line p-6">
                  <p className="eyebrow">
                    <span className="dot" />
                    What happens next
                  </p>
                  <ol className="mt-5">
                    {nextSteps.map((step) => (
                      <li
                        key={step.number}
                        className="grid grid-cols-[2rem_1fr] gap-3 border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0"
                      >
                        <span className="font-mono text-[0.58rem] text-accent">
                          {step.number}
                        </span>
                        <div>
                          <p className="text-[0.85rem] font-medium">{step.title}</p>
                          <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-4 flex items-start gap-3 rounded-[0.35rem] border border-line bg-surface/50 p-5">
                  <span className="availability-dot mt-1.5" aria-hidden="true" />
                  <div>
                    <p className="text-[0.85rem] font-medium">
                      {siteConfig.availability.label}
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">
                      {siteConfig.availability.note}. Two project slots at a
                      time, so every partner gets proper attention.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-4 rounded-[0.35rem] border border-line p-5">
                  <p className="text-[0.85rem] font-medium">Have a question first?</p>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted">
                    The FAQ covers process, pricing, ownership and timelines
                    without the sales conversation.
                  </p>
                  <Link
                    href="/faq"
                    className="group mt-3 inline-flex items-center gap-2 text-[0.78rem] font-medium"
                  >
                    <span className="link-line">Read the FAQ</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="newsletter" className="border-y border-line bg-surface/40">
        <div className="shell section-pad-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">
                <span className="dot" />
                Not ready to talk?
              </p>
              <h2 className="mt-5 text-heading">
                Keep in <em className="italic">touch.</em>
              </h2>
              <p className="mt-4 max-w-[32rem] text-sm leading-relaxed text-ink-soft">
                A letter every month or two: new work, notes on craft and the
                occasional thing worth looking at. No noise, no sales sequence.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5">
              <NewsletterForm />
              <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted">
                Or simply email {siteConfig.email}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
