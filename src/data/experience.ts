import type {
  Certification,
  EducationEntry,
  Role,
} from "@/lib/types";

export const experience: Role[] = [
  {
    period: "2022 — Present",
    start: "2022",
    end: "Present",
    role: "Independent design engineer",
    company: "Caelum Studio",
    location: "Lisbon / Remote",
    type: "Independent practice",
    summary:
      "A deliberately small practice working with founders and product teams on the full arc of a digital product — strategy, design, systems and front-end. Most partnerships run for months or years, not weeks.",
    highlights: [
      "Led product design and the design system for Meridian’s wealth platform, now used by advisors across Europe.",
      "Designed and built brand and booking experiences for Terra Collective, Forma and Nocturne Records.",
      "Partnered with early-stage founders as a fractional design lead through their first launches and funding rounds.",
      "Built a network of trusted specialists — motion, 3D, copy, photography — assembled per project, never sold as overhead.",
    ],
    stack: ["Figma", "Next.js", "TypeScript", "Tailwind CSS", "Sanity"],
  },
  {
    period: "2021 — 2022",
    start: "2021",
    end: "2022",
    role: "Senior product designer",
    company: "Northline",
    location: "Berlin, Germany",
    type: "Full-time",
    summary:
      "Joined a 40-person product studio to lead design on a financial planning platform and help establish a shared design system across three product teams.",
    highlights: [
      "Led the redesign of the core planning experience, reducing time-to-first-insight from days to minutes in testing.",
      "Introduced a token-based design system adopted by three squads and the marketing team.",
      "Mentored two mid-level designers and ran the studio’s weekly critique.",
    ],
    stack: ["Figma", "React", "Storybook", "D3"],
  },
  {
    period: "2019 — 2021",
    start: "2019",
    end: "2021",
    role: "Product designer",
    company: "Fieldwork",
    location: "London, United Kingdom",
    type: "Full-time",
    summary:
      "Designed service and digital products for cultural and civic clients, learning how to make rigorous work inside complex stakeholder environments.",
    highlights: [
      "Designed a public-facing booking service used by more than 200,000 people a year.",
      "Worked with researchers on an accessibility-led redesign of a national heritage archive.",
      "Moved from static design to design engineering, shipping production components alongside the front-end team.",
    ],
    stack: ["Figma", "Sketch", "HTML/CSS", "JavaScript"],
  },
  {
    period: "2016 — 2019",
    start: "2016",
    end: "2019",
    role: "UI designer",
    company: "Studio Mono",
    location: "Lisbon, Portugal",
    type: "Full-time",
    summary:
      "First studio role: a broad education in typography, brand systems and the craft of making digital work that feels physical.",
    highlights: [
      "Designed identities, websites and editorial systems for independent Portuguese brands.",
      "Learned the studio’s type-first approach to layout, still visible in everything I make.",
      "Started writing small front-end builds to protect the details in production.",
    ],
    stack: ["Figma", "Adobe CC", "HTML/CSS", "WordPress"],
  },
];

export const education: EducationEntry[] = [
  {
    period: "2012 — 2016",
    title: "BA (Hons) Interaction Design",
    institution: "Lisbon School of Design & Technology",
    location: "Lisbon, Portugal",
    distinction: "First Class Honours",
    description:
      "A practice-led degree spanning interaction design, typography, physical computing and design history. Final project explored wayfinding in public hospitals, and was exhibited at the school’s graduate show.",
  },
  {
    period: "2015",
    title: "Erasmus exchange — Visual Communication",
    institution: "Werkplaats Typografie",
    location: "Arnhem, Netherlands",
    distinction: "Studio programme",
    description:
      "A semester inside a renowned typography workshop: making books, interrogating grids and learning that constraint is a creative material.",
  },
];

export const certifications: Certification[] = [
  {
    year: "2024",
    title: "Advanced React Patterns",
    issuer: "Frontend Masters",
    focus: "Composition, state modelling and accessibility in production React applications.",
  },
  {
    year: "2023",
    title: "Design Systems Leadership",
    issuer: "Design Systems Collective",
    focus: "Governance, adoption and the organisational work behind a system that lasts.",
  },
  {
    year: "2022",
    title: "Motion Design for Interfaces",
    issuer: "School of Motion",
    focus: "Timing, choreography and the craft of motion that serves a product rather than adorning it.",
  },
  {
    year: "2021",
    title: "Web Accessibility Specialist",
    issuer: "IAAP",
    focus: "WCAG 2.2, assistive technology and inclusive interaction patterns.",
  },
  {
    year: "2019",
    title: "Designing for Behaviour",
    issuer: "Behavioural Design Academy",
    focus: "Applied behavioural science, ethical persuasion and decision architecture.",
  },
];

export const speaking = [
  {
    year: "2026",
    title: "Designing the handoff away",
    venue: "Lisbon Design Week — Studio Sessions",
  },
  {
    year: "2025",
    title: "Systems that survive contact with production",
    venue: "Front-end Lisbon",
  },
  {
    year: "2024",
    title: "The quiet interface",
    venue: "Interaction Design Meetup, Porto",
  },
];
