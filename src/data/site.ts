import { siteUrl } from "@/lib/utils";

export const siteConfig = {
  name: "Elias Caelum",
  shortName: "Elias",
  brand: "Caelum",
  role: "Design Engineer & Creative Developer",
  title: "Elias Caelum — Design Engineer in Lisbon",
  description:
    "Independent design engineer crafting considered digital products, brands and interfaces for ambitious teams. This site is also a free, open-source Next.js portfolio template you can download and make your own.",
  longDescription:
    "Elias Caelum is an independent design engineer working between product design and front-end development. He helps ambitious teams turn complex ideas into clear, characterful digital products — from first sketch to production code. The site is also a free, open-source Next.js portfolio template.",
  url: siteUrl,
  email: "hello@eliascaelum.com",
  location: {
    city: "Lisbon",
    country: "Portugal",
    timezone: "Europe/Lisbon",
    timezoneLabel: "WEST (UTC+1)",
    coordinates: "38.7223° N, 9.1393° W",
  },
  availability: {
    available: true,
    label: "Available for select projects",
    note: "Booking new engagements for February 2027",
    short: "Booking Q1 2027",
  },
  experienceYears: 10,
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      handle: "in/eliascaelum",
    },
    {
      label: "GitHub",
      href: "https://github.com/",
      handle: "@eliascaelum",
    },
    {
      label: "Dribbble",
      href: "https://dribbble.com/",
      handle: "@eliascaelum",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      handle: "@eliascaelum",
    },
  ],
  hero: {
    eyebrow: "Independent design engineer — Lisbon, Portugal",
    headline: ["I design", "interfaces", "with a pulse."],
    intro:
      "I’m Elias, an independent design engineer working where product thinking, interface design and production code meet. I help ambitious teams make digital products that feel considered — and impossible to confuse with anyone else’s.",
    primaryCta: "Explore selected work",
    secondaryCta: "Start a project",
  },
  about: {
    intro:
      "I work at the seam between product design and front-end engineering. That usually means fewer handoffs, sharper decisions and a final product that looks like the idea we started with.",
    paragraphs: [
      "Raised in Porto, based in Lisbon. I’ve spent the last decade designing and building digital products for early-stage founders, product teams and cultural institutions across Europe. Before going independent, I worked in-house and in studios — Northline in Berlin, Fieldwork in London, Studio Mono in Lisbon — learning how good work actually gets made.",
      "My practice brings strategy, interaction design, design systems and production-grade front-end into one conversation. I care about the moment a product stops feeling like software and starts feeling obvious. I care, too, about the unglamorous parts: edge cases, empty states, performance budgets and the tiny details that decide whether something is trusted.",
      "I keep the studio deliberately small. A handful of partners each year, direct communication, no account layer. When a project needs specialists — motion, 3D, copy, photography — I bring in people I’ve worked with for years, and we make something better than any of us would alone.",
    ],
    mission:
      "To make digital work that earns attention honestly — through clarity, character and care rather than noise.",
    offScreen: [
      "Long-distance cycling on roads that end in the sea",
      "Film photography, mostly unfinished rolls",
      "Cooking for more people than planned",
      "Keeping a growing list of Lisbon’s best pastéis de nata",
    ],
  },
  values: [
    {
      number: "01",
      title: "Clarity before cleverness",
      body: "The most elegant solution is usually the one a person understands without being taught. I start with structure, language and hierarchy before adding character.",
    },
    {
      number: "02",
      title: "Craft is a form of respect",
      body: "Details are not decoration. A well-set line, a considered transition and a fast page all say the same thing: we value your time.",
    },
    {
      number: "03",
      title: "The handoff is the work",
      body: "A concept that dies in development is not finished. I design in systems, prototype in real conditions and stay close to the build.",
    },
    {
      number: "04",
      title: "Leave room for delight",
      body: "Useful doesn’t have to mean forgettable. A moment of surprise, used sparingly, can turn a transaction into a relationship.",
    },
  ],
  process: [
    {
      number: "01",
      title: "Listen",
      description:
        "We start with the actual problem: your goals, constraints, users and the business around them. I ask a lot of questions and write down the answers.",
    },
    {
      number: "02",
      title: "Frame",
      description:
        "Together we define the territory — positioning, principles, flows and the smallest version worth making. No pixels until the thinking is visible.",
    },
    {
      number: "03",
      title: "Make",
      description:
        "Design and code move in parallel. I work in real interfaces early, test assumptions quickly and show progress in weekly, honest reviews.",
    },
    {
      number: "04",
      title: "Ship",
      description:
        "Production build, accessibility, performance and documentation. Launch day is a checkpoint, not the finish line.",
    },
    {
      number: "05",
      title: "Care",
      description:
        "A considered handover, a measured first month and optional retainer support while the product finds its rhythm.",
    },
  ],
  milestones: [
    {
      year: "2026",
      title: "Meridian opens to private clients",
      detail:
        "A two-year product partnership grew into a full platform for advisors and the families they serve.",
    },
    {
      year: "2025",
      title: "Terra Collective launches direct",
      detail:
        "Brand, editorial system and booking experience shipped as one coherent, self-managed platform.",
    },
    {
      year: "2024",
      title: "The studio, refined",
      detail:
        "The practice settled into a deliberately small shape: a few deep partnerships, built end to end.",
    },
    {
      year: "2022",
      title: "Back to Lisbon",
      detail:
        "After three years between London and Berlin, I returned home and set up a studio close to the river.",
    },
  ],
  stats: [
    { value: 10, suffix: "+", label: "Years of practice" },
    { value: 40, suffix: "+", label: "Products shipped" },
    { value: 6, suffix: "", label: "Industries served" },
  ],
  engagement: {
    note: "Most partnerships begin with a short, paid discovery sprint. It gives us both a clear view of the problem before committing to the full build.",
    responseTime: "Replies within two working days",
  },
  legal: {
    lastUpdated: "December 2026",
  },
  repository: {
    label: "Caelum portfolio source",
    url: "https://github.com/jawadiftikhar-dev/caelum-portfolio",
    download:
      "https://github.com/jawadiftikhar-dev/caelum-portfolio/archive/refs/heads/main.zip",
  },
  credits: {
    label: "Built by Jawad Iftikhar",
    name: "Jawad Iftikhar",
    url: "https://www.jawadiftikhar.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
