import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { WorkGallery } from "@/components/work/work-gallery";
import { ContactCta } from "@/components/sections/contact-cta";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "A portfolio of case studies across product design, brand identity, web and mobile — including Meridian, Terra, Motive, Forma, Aster and Nocturne.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected work — Elias Caelum",
    description:
      "Six considered case studies across product, brand, web and mobile. Strategy, design and production code.",
    url: "/work",
    images: [ogImage],
  },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio / Selected work"
        title={
          <>
            Work with the
            <br /> <em className="italic">thinking</em> left in.
          </>
        }
        intro="Six partnerships, told properly: the constraint, the decisions, the trade-offs and what happened next. No mood boards without a reason."
        breadcrumb={[{ label: "Work" }]}
        meta={[
          { label: "Case studies", value: "06" },
          { label: "Disciplines", value: "Product, brand, web & mobile" },
          { label: "Years", value: "2023 — 2026" },
          { label: "Clients", value: "Founders, teams & studios" },
        ]}
        aside={
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 lg:mt-2">
            <div>
              <p className="label-text">Case studies</p>
              <p className="mt-2 text-sm">06</p>
            </div>
            <div>
              <p className="label-text">Years</p>
              <p className="mt-2 text-sm">2023 — 2026</p>
            </div>
            <div>
              <p className="label-text">Disciplines</p>
              <p className="mt-2 text-sm">Product, brand, web & mobile</p>
            </div>
            <div>
              <p className="label-text">Clients</p>
              <p className="mt-2 text-sm">Founders, teams & studios</p>
            </div>
          </div>
        }
      />

      <WorkGallery />

      <section className="border-y border-line bg-surface/40">
        <div className="shell section-pad-sm">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[38rem] font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.1] tracking-[-0.025em]">
              Every project on this page was made with the same belief: clarity
              is a feature, and craft is a form of{" "}
              <em className="italic text-accent">respect.</em>
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/services" className="btn btn-outline">
                How I work
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Your project next"
        title="The right project is a meeting of minds."
        description="If you have a product that needs clarity, a brand that needs courage or a site that deserves better, I would like to hear about it."
      />
    </>
  );
}
