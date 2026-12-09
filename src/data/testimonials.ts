import type { Testimonial } from "@/lib/types";

export const testimonials: Testimonial[] = [
  {
    id: "mara-meridian",
    quote:
      "Elias lives in the rare overlap where taste and engineering make each other better. He didn’t just redesign our platform; he gave the whole team a clearer way to think about it.",
    name: "Mara Lindqvist",
    role: "VP of Product",
    company: "Meridian Capital",
    projectSlug: "meridian",
    discipline: "Product",
    featured: true,
  },
  {
    id: "jonas-terra",
    quote:
      "He understood the tension in our brand — wild places, serious operations — and resolved it with a system we have used every single day since. Working with him felt less like hiring a vendor and more like gaining a partner.",
    name: "Jonas Almeida",
    role: "Founder",
    company: "Terra Collective",
    projectSlug: "terra",
    discipline: "Brand",
    featured: true,
  },
  {
    id: "priya-motive",
    quote:
      "The calmest person in a room full of moving parts. Elias asked better questions than our product team, then shipped a design system that made the answers visible.",
    name: "Priya Raman",
    role: "Head of Design",
    company: "Motive Mobility",
    projectSlug: "motive",
    discipline: "Product",
    featured: true,
  },
  {
    id: "sofia-forma",
    quote:
      "Our work is quiet, and we needed a website that could be quiet too without disappearing. Elias gave us restraint with confidence. Clients now arrive already understanding what we care about.",
    name: "Sofia Ventura",
    role: "Partner",
    company: "Forma Arquitetos",
    projectSlug: "forma",
    discipline: "Web",
    featured: true,
  },
  {
    id: "lena-aster",
    quote:
      "He treated our users with the same care we do. Every flow was tested for tone, not just usability. As a clinician, that is rare and deeply valuable.",
    name: "Dr. Lena Okafor",
    role: "Co-founder",
    company: "Aster Health",
    projectSlug: "aster",
    discipline: "Product",
  },
  {
    id: "theo-nocturne",
    quote:
      "We asked for a logo and got a language. The identity works on a record sleeve at 12 inches and a phone at 390 pixels. Our artists actually want to use it.",
    name: "Theo Mercer",
    role: "Label Director",
    company: "Nocturne Records",
    projectSlug: "nocturne",
    discipline: "Brand",
  },
  {
    id: "clara-advisory",
    quote:
      "Elias joined a messy early-stage conversation and left us with clarity, a prototype and a plan. No theatre, no jargon. Just an unusually good mind for product decisions.",
    name: "Clara Nogueira",
    role: "Founder",
    company: "Vela",
    discipline: "Advisory",
  },
  {
    id: "rui-advisory",
    quote:
      "He is the person you want in the room when something has to be both ambitious and shippable. Direct, thoughtful and completely allergic to wasted motion.",
    name: "Rui Fonseca",
    role: "Engineering Lead",
    company: "Praxis Studio",
    discipline: "Web",
  },
];

export const featuredTestimonials = testimonials.filter(
  (testimonial) => testimonial.featured,
);

export function getTestimonialForProject(slug: string) {
  return testimonials.find((testimonial) => testimonial.projectSlug === slug);
}
