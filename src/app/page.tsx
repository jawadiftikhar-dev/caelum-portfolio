import type { Metadata } from "next";
import { featuredProjects, projects } from "@/data/projects";
import { featuredTestimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/site";
import { HomeHero } from "@/components/home/home-hero";
import { ClientMarquee } from "@/components/home/client-marquee";
import { FeaturedWork } from "@/components/home/featured-work";
import { Expertise } from "@/components/home/expertise";
import { AboutTeaser } from "@/components/home/about-teaser";
import { Milestones } from "@/components/home/milestones";
import { ProcessSection } from "@/components/home/process-section";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { JournalPreview } from "@/components/home/journal-preview";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: {
    absolute: "Elias Caelum — Design Engineer & Creative Developer",
  },
  description:
    "Independent design engineer in Lisbon crafting considered digital products, brands and interfaces. Product design, design engineering and creative development — from first sketch to production code. This portfolio is also a free, open-source Next.js portfolio template to download and customize.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const heroProject = featuredProjects[1];

  const carouselTestimonials = featuredTestimonials.map((testimonial) => {
    const project = testimonial.projectSlug
      ? projects.find((item) => item.slug === testimonial.projectSlug)
      : undefined;

    return {
      id: testimonial.id,
      quote: testimonial.quote,
      name: testimonial.name,
      role: testimonial.role,
      company: testimonial.company,
      discipline: testimonial.discipline,
      projectTitle: project?.title,
      projectHref: project ? `/work/${project.slug}` : undefined,
    };
  });

  return (
    <>
      <HomeHero
        project={{
          slug: heroProject.slug,
          title: heroProject.title,
          cover: heroProject.cover,
        }}
        stats={siteConfig.stats}
        intro={siteConfig.hero.intro}
      />
      <ClientMarquee />
      <FeaturedWork />
      <Expertise />
      <AboutTeaser />
      <Milestones />
      <ProcessSection />
      <TestimonialCarousel testimonials={carouselTestimonials} />
      <JournalPreview />
      <ContactCta />
    </>
  );
}
