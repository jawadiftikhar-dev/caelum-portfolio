import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    slug: "product-design",
    number: "01",
    title: "Product design",
    tagline: "From fuzzy brief to a product people can navigate by instinct.",
    description:
      "End-to-end product design for teams building something new or untangling something that grew faster than it should have.",
    intro: [
      "Good product design is not a coat of paint added at the end. It is the work of deciding what the product is, who it serves and how it should behave — then expressing those decisions in an interface that feels inevitable.",
      "I work best with teams who have a real problem and the courage to look at it closely. We will map the territory, reduce the complexity, test the parts that matter and leave you with a product and a system that can keep evolving.",
    ],
    icon: "Compass",
    timeline: "6–14 weeks",
    engagement: "Project-based, from discovery to launch",
    bestFor: [
      "Early-stage products finding their form",
      "Established tools that have outgrown their interface",
      "Teams without a senior product designer",
      "New product lines inside larger organisations",
    ],
    outcomes: [
      "A clear product strategy the whole team can use",
      "An interface that makes the next action obvious",
      "A tested, documented design system",
      "A confident path from prototype to build",
    ],
    deliverables: [
      {
        title: "Product strategy",
        description:
          "Audience, positioning, principles, success measures and a prioritised map of the experience.",
      },
      {
        title: "Information architecture",
        description:
          "Navigation, content models, flows and states — the structural work that makes screens simple.",
      },
      {
        title: "Interface design",
        description:
          "High-fidelity, responsive design for the moments that matter most, delivered as working prototypes where possible.",
      },
      {
        title: "Research & testing",
        description:
          "Focused interviews and usability sessions to replace opinions with evidence at the points of highest risk.",
      },
      {
        title: "Design system",
        description:
          "Tokens, components, patterns and documentation built to survive beyond the launch.",
      },
      {
        title: "Build partnership",
        description:
          "Specs, design QA and direct collaboration with engineering — or the build itself, if you need it.",
      },
    ],
    process: [
      {
        title: "Discover",
        description:
          "A short, focused sprint to understand the business, the users and the real constraint. We leave with a brief everyone agrees on.",
      },
      {
        title: "Frame",
        description:
          "Flows, structure and principles. We decide what the product is before deciding what it looks like.",
      },
      {
        title: "Make",
        description:
          "Design in cycles — sketch, prototype, test, refine. You see honest progress every week, not a reveal at the end.",
      },
      {
        title: "Equip",
        description:
          "A documented system, a clean handover and a team that knows how to extend the work without me in the room.",
      },
    ],
    relatedCategories: ["Product", "Mobile", "Design Systems"],
    seoDescription:
      "End-to-end product design for ambitious teams — strategy, UX, interface design and design systems by independent design engineer Elias Caelum.",
  },
  {
    slug: "design-engineering",
    number: "02",
    title: "Design engineering",
    tagline: "Where the design stays intact all the way to production.",
    description:
      "Production-grade front-end built by the person who designed it. No lossy handoff, no surprise compromises.",
    intro: [
      "The gap between a polished design file and a living product is where most of the character gets lost. I close that gap by designing and building in the same pair of hands.",
      "That means real components, real content, real performance budgets — from the first prototype. The result is not simply a faithful build. It is a better one, because design decisions are made with the constraints of production in view.",
    ],
    icon: "Code2",
    timeline: "4–12 weeks",
    engagement: "Build-only, or as part of a wider design engagement",
    bestFor: [
      "Design teams without front-end capacity",
      "Marketing sites that need to feel distinctive",
      "Products with a high bar for interaction and motion",
      "Teams who care about accessibility and speed",
    ],
    outcomes: [
      "A fast, accessible, production-ready front-end",
      "Design tokens and components implemented as code",
      "Motion that feels native, not bolted on",
      "A codebase your team can actually maintain",
    ],
    deliverables: [
      {
        title: "Next.js development",
        description:
          "Typed, component-driven builds with server rendering, image optimisation and clean deployment.",
      },
      {
        title: "Design tokens",
        description:
          "Colour, type, spacing and motion translated into a single source of truth in code.",
      },
      {
        title: "Component library",
        description:
          "Accessible, documented components with sensible defaults and room for the odd exception.",
      },
      {
        title: "Motion system",
        description:
          "Page transitions, reveals and micro-interactions with reduced-motion support built in.",
      },
      {
        title: "CMS integration",
        description:
          "An editing experience that respects the design: composable sections, sensible constraints, no fear.",
      },
      {
        title: "Performance & QA",
        description:
          "Core Web Vitals, cross-browser testing, keyboard access and screen-reader checks before launch.",
      },
    ],
    process: [
      {
        title: "Audit",
        description:
          "A practical review of the design, the stack and the constraints. We agree on the bar before writing code.",
      },
      {
        title: "Architect",
        description:
          "Component boundaries, content model, tokens and performance budget. The decisions that keep a build calm.",
      },
      {
        title: "Build",
        description:
          "Small, visible increments. You get a live preview from week one and no surprises at the end.",
      },
      {
        title: "Harden",
        description:
          "Accessibility, speed, fallbacks and documentation. The unglamorous work that makes it feel finished.",
      },
    ],
    relatedCategories: ["Web", "Product", "Design Systems"],
    seoDescription:
      "Design engineering by Elias Caelum — production-grade Next.js front-end, design systems, motion and accessibility built by the designer.",
  },
  {
    slug: "brand-identity",
    number: "03",
    title: "Brand & identity",
    tagline: "An identity with a point of view — and a system to carry it.",
    description:
      "Positioning, visual language and the tools to use them, for brands that need to be recognised before they are explained.",
    intro: [
      "A brand is not a logo and a palette. It is a set of decisions about what you stand for, how you sound and what people should feel when they encounter you. I build identities from that centre outward.",
      "The work is equal parts strategy and craft: a clear verbal idea, a distinctive visual system, and a practical guide that lets a small team apply it with confidence on a Tuesday afternoon.",
    ],
    icon: "PenTool",
    timeline: "6–10 weeks",
    engagement: "Fixed-scope identity project",
    bestFor: [
      "Independent businesses becoming more visible",
      "Studios and practices with a story worth telling",
      "Product companies outgrowing an early identity",
      "Rebrands that need to keep existing equity",
    ],
    outcomes: [
      "A positioning idea people can repeat",
      "A recognisable, flexible visual system",
      "A type and colour language with real range",
      "Guidelines your team will actually use",
    ],
    deliverables: [
      {
        title: "Strategy & positioning",
        description:
          "Audience, competitors, difference and a clear verbal territory — tested in workshops, not invented in isolation.",
      },
      {
        title: "Visual identity",
        description:
          "Logo or wordmark, typography, colour, image direction and the graphic behaviour that ties it together.",
      },
      {
        title: "Verbal identity",
        description:
          "Tone of voice, key messages and a short copy toolkit so the brand sounds like itself everywhere.",
      },
      {
        title: "Applications",
        description:
          "The touchpoints that matter now: website, decks, stationery, packaging, social templates or signage.",
      },
      {
        title: "Brand guidelines",
        description:
          "A concise, visual guide to using the system — with principles and examples, not a 90-page rulebook.",
      },
      {
        title: "Digital foundation",
        description:
          "A website or landing experience that puts the new identity into the world with intent.",
      },
    ],
    process: [
      {
        title: "Interrogate",
        description:
          "Workshops, conversations and an honest look at where the brand is now. We name the real strategic question.",
      },
      {
        title: "Position",
        description:
          "A written territory and creative direction. We agree on the idea before falling in love with a look.",
      },
      {
        title: "Design",
        description:
          "Two considered routes, one chosen direction, then the deep work of building a system with range.",
      },
      {
        title: "Apply",
        description:
          "Real touchpoints, real constraints, real files. The identity is proven in use before it is signed off.",
      },
    ],
    relatedCategories: ["Brand", "Web"],
    seoDescription:
      "Brand strategy, visual identity and guidelines for independent businesses and ambitious teams, by designer Elias Caelum.",
  },
  {
    slug: "creative-development",
    number: "04",
    title: "Creative development",
    tagline: "Immersive web moments, engineered with restraint.",
    description:
      "Interactive experiences, motion and art direction for launches, campaigns and stories that deserve more than a template.",
    intro: [
      "The web can be a medium, not just a container. Used well, motion, sound and space can make a story feel physical — and make a brand impossible to confuse with its competitors.",
      "Used badly, they make a page slower and a visitor tired. My approach is to start with the narrative, choose one strong idea, and engineer it to be fast, accessible and beautiful on the devices people actually use.",
    ],
    icon: "Sparkles",
    timeline: "4–9 weeks",
    engagement: "Campaign, launch or one-off experience",
    bestFor: [
      "Product launches and campaign moments",
      "Cultural and editorial projects",
      "Brand worlds that need a signature digital expression",
      "Teams wanting a distinctive site, not a theme",
    ],
    outcomes: [
      "A strong, ownable creative concept",
      "An experience that stays fast and accessible",
      "Motion and interaction with a reason to exist",
      "A build your team can extend with confidence",
    ],
    deliverables: [
      {
        title: "Creative direction",
        description:
          "A single, coherent idea for the experience — visual, verbal and behavioural — with references that mean something.",
      },
      {
        title: "Interaction design",
        description:
          "Storyboards, prototypes and choreography for scroll, hover, sound and transitions.",
      },
      {
        title: "WebGL & canvas",
        description:
          "Considered 3D, shaders or generative moments where they genuinely add something — with graceful fallbacks.",
      },
      {
        title: "Front-end build",
        description:
          "A hand-crafted Next.js experience, tuned for performance, reduced motion and real-world networks.",
      },
      {
        title: "Motion system",
        description:
          "Easing, timing and behaviour documented as reusable primitives, not one-off tricks.",
      },
      {
        title: "Launch support",
        description:
          "QA across devices, performance profiling and a calm presence on the day it goes live.",
      },
    ],
    process: [
      {
        title: "Find the idea",
        description:
          "We get clear on the one thing the experience should make people feel or understand. Everything else is secondary.",
      },
      {
        title: "Choreograph",
        description:
          "The story in time: what appears, what moves, what waits. Prototyped early, with real content.",
      },
      {
        title: "Build",
        description:
          "Incremental, performance-aware engineering with a live link from the first week.",
      },
      {
        title: "Tune",
        description:
          "Frame rates, load order, fallbacks and accessibility. Then the tiny timing adjustments that make it feel alive.",
      },
    ],
    relatedCategories: ["Web", "Brand", "Product"],
    seoDescription:
      "Creative development and interactive web experiences — art direction, motion and WebGL built with restraint by Elias Caelum.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
