import type { Project, ProjectCategory } from "@/lib/types";

export const projectCategories: ProjectCategory[] = [
  "Product",
  "Design Systems",
  "Brand",
  "Web",
  "Mobile",
];

export const projects: Project[] = [
  {
    slug: "meridian",
    title: "Meridian",
    subtitle: "A calmer view of private wealth",
    year: "2026",
    client: "Meridian Capital",
    industry: "Wealth management",
    role: "Lead product designer & design engineer",
    timeline: "14 weeks",
    team: "2 designers, 4 engineers, 1 PM",
    categories: ["Product", "Design Systems"],
    featured: true,
    summary:
      "A unified wealth intelligence platform for private clients and their advisors — designed to make complex portfolios feel legible at a glance.",
    intro:
      "Private wealth is rarely simple. Meridian came to us with a powerful analytics engine and an interface that only its authors could love. Our brief was to turn a dense, spreadsheet-shaped tool into a product that clients would actually choose to open — without flattening the nuance advisors relied on.",
    cover: {
      src: "/images/work/meridian-cover.webp",
      alt: "A quiet modern villa with a pool, surrounded by mature trees",
    },
    story: {
      challenge: [
        "Meridian’s clients hold assets across accounts, currencies and generations. The old platform surfaced every data point with equal weight: dozens of tabs, dense tables and a navigation model that mirrored the internal org chart rather than the questions people were asking.",
        "Advisors were exporting everything to spreadsheets to tell a story. Clients logged in once a quarter, when they had to. The team needed a new information architecture that respected both audiences without building two products.",
      ],
      approach: [
        {
          title: "Start with the questions",
          body: "We interviewed twelve advisors and eight client families, then rewrote the product around the four questions they returned to: How am I doing? Why? What changed? What should I do next? Those questions became the spine of the navigation and the brief for every screen.",
        },
        {
          title: "Design the calm",
          body: "We stripped the palette to warm neutrals and a single mineral green for action. Data was layered: a clear headline, one supporting measure, then detail on request. Motion was used to show change over time—never for decoration.",
        },
        {
          title: "Build the system, not the screens",
          body: "Because the platform would keep growing, we built a token-driven component library with the engineering team. Charts, tables, empty states and permissions all became documented primitives with accessible defaults.",
        },
      ],
      solution: [
        "The new Meridian opens on a single, personal overview: a plain-language summary, performance in context and the few changes that deserve attention. Advisors switch into a concentrated workspace with shared annotations, scenario planning and a report builder that produces something a family can read together.",
        "Every interaction was designed in code from week three. By the time we handed over, the team had a working design system, a production component library and a documented set of principles for the next twelve months of work.",
      ],
      outcome:
        "Meridian launched to its first cohort in spring 2026. The platform now supports twice the assets under management on the same team, and the design system has become the reference for every new product surface in the business.",
    },
    results: [
      { value: "42%", label: "Faster portfolio review" },
      { value: "96%", label: "Task success in moderated tests" },
      { value: "2.1×", label: "Weekly client engagement" },
    ],
    scope: [
      "Product strategy",
      "Information architecture",
      "Interface design",
      "Design system",
      "Front-end engineering",
      "Data visualisation",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "D3", "Storybook", "Figma"],
    gallery: [
      {
        title: "The overview",
        caption:
          "A calm, legible entry point to a complex financial life — designed around the questions families actually ask.",
        src: "/images/work/meridian-3.webp",
        alt: "A modern home with warm interior light at dusk",
      },
      {
        title: "The advisor workspace",
        caption:
          "A quiet place for scenarios, annotations and shared decisions. Dense by necessity, calm by design.",
        src: "/images/work/meridian-2.webp",
        alt: "A minimal glass-walled office corridor with soft daylight",
      },
      {
        title: "In the world",
        caption:
          "A product for private lives, not trading floors. The experience borrows its pace and material language from architecture.",
        src: "/images/work/meridian-cover.webp",
        alt: "A secluded contemporary villa with a swimming pool",
      },
    ],
    seoDescription:
      "Meridian is a wealth intelligence platform designed to make complex portfolios legible at a glance. A product design and design engineering case study by Elias Caelum.",
  },
  {
    slug: "terra",
    title: "Terra",
    subtitle: "Travel that gives back more than it takes",
    year: "2025",
    client: "Terra Collective",
    industry: "Regenerative travel",
    role: "Brand designer & digital design engineer",
    timeline: "10 weeks",
    team: "1 designer, 2 engineers, 1 founder",
    categories: ["Brand", "Web"],
    featured: true,
    summary:
      "A regenerative travel company asked for a brand and booking experience that could sell quiet, responsible journeys without looking like a sustainability brochure.",
    intro:
      "Terra works with small, independent lodges that restore the landscapes around them. The stories were extraordinary; the existing site read like a policy document. We needed to build a brand and a place to book that felt as alive as the places themselves — and that the team could run without a developer.",
    cover: {
      src: "/images/work/terra-cover.webp",
      alt: "A timber cabin on a still mountain lake at first light",
    },
    story: {
      challenge: [
        "Sustainable travel has a visual cliché problem: green, beige, stock photography of leaves. Terra’s offer was more interesting — distinct places, real people, measurable impact — but the brand had no way to carry that nuance.",
        "The commercial brief was just as important. Most bookings happened over email, and the small team had no capacity for a site that required constant technical support. The experience had to be editorial, fast and completely self-manageable.",
      ],
      approach: [
        {
          title: "A place, not a palette",
          body: "We built the identity from cartography and field notebooks: precise coordinates, generous white space, warm paper tones and a single, unmistakable sun. Photography does the emotional work; typography keeps it grounded.",
        },
        {
          title: "Make the impact visible",
          body: "Every journey carries a short impact ledger — what the stay funds, who it employs, what has been restored. We designed this as part of the editorial story, not a badge bolted on at the end.",
        },
        {
          title: "Built to be edited",
          body: "The site is a set of opinionated, composable sections. Terra can publish a new lodge, storyteller or field note in minutes, and the layout holds together without design supervision.",
        },
      ],
      solution: [
        "The result is a digital field guide: a slow, confident brand with a booking flow that stays out of the way. Each journey is treated like a chapter, with the price, dates and practical details kept close to the story and never hidden behind another click.",
        "We delivered the identity, a type and colour system, a photography direction, and a custom Next.js site connected to a headless CMS. Then we spent a morning teaching the team to run it. The last time we checked, they had published forty new pieces of content without us.",
      ],
      outcome:
        "Terra now takes the majority of its bookings directly. More importantly, the brand gives the team language and visuals for a business they had been explaining apologetically for years.",
    },
    results: [
      { value: "27%", label: "More direct bookings" },
      { value: "1.8s", label: "Largest contentful paint" },
      { value: "41%", label: "Longer sessions" },
    ],
    scope: [
      "Brand strategy",
      "Visual identity",
      "Art direction",
      "Experience design",
      "Next.js development",
      "Headless CMS",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Motion", "Vercel"],
    gallery: [
      {
        title: "The field guide",
        caption:
          "A homepage built around one honest question: where would you like to disappear to?",
        src: "/images/work/terra-3.webp",
        alt: "Sunlight falling through a dense green forest",
      },
      {
        title: "The journey",
        caption:
          "Editorial storytelling with practical details — dates, places and impact — always within reach.",
        src: "/images/work/terra-2.webp",
        alt: "A wide mountain valley with snow-capped peaks and pine forest",
      },
      {
        title: "The place itself",
        caption:
          "A visual language drawn from field notebooks, coordinates and the long, slow horizon.",
        src: "/images/work/terra-cover.webp",
        alt: "A wooden cabin reflected in a calm alpine lake",
      },
    ],
    seoDescription:
      "Terra Collective is a brand and digital experience for regenerative travel — a case study in editorial design and self-managed storytelling by Elias Caelum.",
  },
  {
    slug: "motive",
    title: "Motive",
    subtitle: "Fleet operations, finally in motion",
    year: "2025",
    client: "Motive Mobility",
    industry: "Electric mobility",
    role: "Principal product designer",
    timeline: "18 weeks",
    team: "2 designers, 5 engineers, 1 PM",
    categories: ["Product", "Mobile"],
    featured: true,
    summary:
      "A dispatch and operations workspace for electric fleets — redesigned around the people doing the job, not the database behind it.",
    intro:
      "Motive’s operations team had built a tool that worked, in the way a workshop built from spare parts works. Dispatchers were managing hundreds of vehicles across three cities in spreadsheets glued to an internal panel. Every delayed charge or missed pickup rippled into the evening.",
    cover: {
      src: "/images/work/motive-cover.webp",
      alt: "A wide city street between tall glass buildings",
    },
    story: {
      challenge: [
        "Dispatchers made dozens of high-stakes decisions an hour while field drivers made split-second ones. The product treated both as viewers of the same data. On top of that, most staff worked from a van or a desk with one hand free, often on mediocre phones.",
        "The technical constraints were real: intermittent connectivity, live vehicle streams and a legacy dispatch engine that could not be replaced overnight. The design had to be honest about what was possible while giving the team a path to something better.",
      ],
      approach: [
        {
          title: "Ride along first",
          body: "Two days in the field and several shifts in the dispatch room. We mapped every interruption, every radio call and every workaround. The insights were rarely in the requirements document.",
        },
        {
          title: "Design the next best action",
          body: "Rather than another wall of live metrics, the new interface centres on a short queue of decisions: what needs attention, why and what to do about it. Everything else is deliberately one layer away.",
        },
        {
          title: "One system, two rhythms",
          body: "Desktop and mobile share components, tokens and language, but not layouts. The phone is built for quick, offline-tolerant actions; the desk is built for oversight.",
        },
      ],
      solution: [
        "Motive now has a mobile-first operations app for drivers and a calm command view for dispatchers. The two surfaces share a status language that everyone understands, so a change in one place is immediately legible in the other.",
        "We shipped in phases: first the driver app, then the dispatch view, then the analytics layer. Each phase was tested in a live depot before release, and each release replaced a spreadsheet that people were genuinely sad to see go.",
      ],
      outcome:
        "Within a quarter of rollout, Motive’s dispatch team was handling 30% more vehicles without adding headcount. The design system now underpins their charge-points product too.",
    },
    results: [
      { value: "31%", label: "Fewer dispatch errors" },
      { value: "18", label: "Fleets onboarded in Q1" },
      { value: "2×", label: "Vehicles per dispatcher" },
    ],
    scope: [
      "Product discovery",
      "Task modelling",
      "Mobile & responsive design",
      "Interaction design",
      "Design system",
      "Usability testing",
    ],
    stack: ["React Native", "TypeScript", "Figma", "Mapbox", "Storybook", "Supabase"],
    gallery: [
      {
        title: "The city",
        caption:
          "A dispatch system designed for places that do not stand still: streets, depots, weather and time.",
        src: "/images/work/motive-cover.webp",
        alt: "A busy city avenue framed by tall modern buildings",
      },
      {
        title: "The vehicle",
        caption:
          "Every vehicle carries a clear identity, status and next action across both field and office.",
        src: "/images/work/motive-2.webp",
        alt: "A dark electric car driving on an open road",
      },
      {
        title: "The driver's view",
        caption:
          "Large targets, honest offline states and a single primary action for every moment of the day.",
        src: "/images/work/motive-3.webp",
        alt: "A driver's hands on the wheel at dusk, city lights blurred outside",
      },
    ],
    seoDescription:
      "Motive is an electric fleet operations product redesigned around dispatchers and drivers. A mobile product design case study by Elias Caelum.",
  },
  {
    slug: "forma",
    title: "Forma",
    subtitle: "An architecture practice, translated to the screen",
    year: "2024",
    client: "Forma Arquitetos",
    industry: "Architecture",
    role: "Design engineer & art director",
    timeline: "8 weeks",
    team: "1 designer, 1 engineer, studio partners",
    categories: ["Web", "Brand"],
    featured: true,
    summary:
      "A digital monograph for a Lisbon architecture studio — built with the same restraint, proportion and material honesty as their buildings.",
    intro:
      "Forma has spent twenty years making buildings that do more with less. Their website did the opposite. We were asked for a platform that could hold two decades of work, make new commissions feel inevitable and still feel unmistakably like the studio.",
    cover: {
      src: "/images/work/forma-cover.webp",
      alt: "The sweeping curved facade of a contemporary building against a blue sky",
    },
    story: {
      challenge: [
        "The studio’s work is quiet, tactile and deeply tied to place. Most architecture sites either disappear behind full-screen photography or bury the work in academic language. Forma wanted neither. They wanted the clarity of a book and the pace of a good conversation.",
        "Every project had an archive of drawings, models and photographs in different states of completion. Any system had to accommodate that reality — and be maintainable by a studio manager, not a web team.",
      ],
      approach: [
        {
          title: "Set the type, set the tone",
          body: "We began with the reading experience: a strict typographic grid, a measured scale and a palette drawn from their material library — lime plaster, basalt, paper. The design is almost entirely made of space and type; images are allowed to breathe.",
        },
        {
          title: "Turn the archive into a structure",
          body: "Projects are organised by place, scale and year, with a consistent narrative structure: context, constraint, gesture, material. Reuse became a feature rather than an afterthought.",
        },
        {
          title: "Remove the theatre",
          body: "No cursor gimmicks, no loader for a 400KB page. A single, restrained page transition, honest captions and an image system compressed for real-world connections. The ambition is in the composition, not the effects.",
        },
      ],
      solution: [
        "The new Forma site is a living monograph: six flagship projects told in depth, a concise index of everything else, and a studio section that reads like a conversation rather than a corporate page.",
        "A bespoke CMS makes publication feel like editing a document. The studio can sequence images, add drawing sets and publish notes without touching a template. The visual system holds its shape across all of it.",
      ],
      outcome:
        "The site launched alongside Forma’s twentieth-anniversary exhibition. It has become the studio’s primary introduction to new clients and the quietest piece of self-promotion they own.",
    },
    results: [
      { value: "2.4×", label: "Qualified enquiries" },
      { value: "94", label: "Lighthouse performance" },
      { value: "68%", label: "Average scroll depth" },
    ],
    scope: [
      "Art direction",
      "Editorial design",
      "Content architecture",
      "Next.js development",
      "CMS design",
      "Performance engineering",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Motion", "Cloudinary"],
    gallery: [
      {
        title: "The index",
        caption:
          "Twenty years of work, ordered with the calm of a printed contents page.",
        src: "/images/work/forma-2.webp",
        alt: "Looking up at a cluster of geometric glass towers",
      },
      {
        title: "The monograph",
        caption:
          "Each project is told through context, constraint, gesture and material — with drawings given equal weight to photographs.",
        src: "/images/work/forma-3.webp",
        alt: "A minimal interior with a black sofa, pale walls and a single plant",
      },
      {
        title: "The material palette",
        caption:
          "Lime plaster, basalt and paper. A visual language drawn directly from the studio’s buildings.",
        src: "/images/work/forma-cover.webp",
        alt: "The curving blue and stone facade of a modern building",
      },
    ],
    seoDescription:
      "Forma is a digital monograph and identity for a Lisbon architecture studio. An editorial web design and development case study by Elias Caelum.",
  },
  {
    slug: "aster",
    title: "Aster",
    subtitle: "A softer kind of health companion",
    year: "2024",
    client: "Aster Health",
    industry: "Digital health",
    role: "Product designer",
    timeline: "12 weeks",
    team: "2 designers, 3 engineers, clinical advisor",
    categories: ["Product", "Mobile"],
    featured: false,
    summary:
      "A daily health companion for people managing a long-term condition — designed to support, not supervise.",
    intro:
      "Most health apps behave like a strict coach: streaks, red badges, guilt. Aster began with a different premise. People living with a chronic condition do not need another authority; they need a place to notice patterns, prepare for appointments and feel a little more in control.",
    cover: {
      src: "/images/work/aster-cover.webp",
      alt: "A person in a yoga pose silhouetted against a soft sunrise",
    },
    story: {
      challenge: [
        "The product needed to support daily logging without becoming a chore, and make that data useful in a clinical conversation without pretending to be a diagnosis. Trust was the whole product. Privacy, tone and accessibility were not features to add later.",
        "The founding team had clinical rigor and a strong point of view, but no product designer. We joined at the whiteboard stage, with a six-month runway and a beta cohort waiting.",
      ],
      approach: [
        {
          title: "Design for the second week",
          body: "Most health apps optimise the first session. We designed for the point where novelty is gone: gentle re-entry after missed days, flexible logging and a home screen that rewards attention rather than compliance.",
        },
        {
          title: "Language first",
          body: "We wrote the product before we drew it. Every prompt was tested for tone: specific, non-judgemental and clear about what the app could and could not do. The visual language followed — warm, soft-edged and deliberately unclinical.",
        },
        {
          title: "A report worth bringing",
          body: "The critical output is a short, printable summary for appointments: what changed, what the person noticed and what they want to discuss. It turns months of small entries into a better conversation.",
        },
      ],
      solution: [
        "Aster is a calm daily companion: a single check-in, a gentle pattern view and a report that belongs to the person, not the platform. Data is never used to shame; privacy controls are written in plain language and available at the point of collection.",
        "We delivered a tested beta, a component library and a clear roadmap for the next two releases. The clinical advisor reviewed every flow, and the whole team tested with people who had been managing their condition for years.",
      ],
      outcome:
        "Aster’s beta cohort stuck with the product long after the novelty window — and, anecdotally, brought better questions to their appointments. The company raised its next round on the back of the retention curve.",
    },
    results: [
      { value: "58%", label: "Week-four retention" },
      { value: "4.8/5", label: "Beta satisfaction" },
      { value: "24%", label: "Fewer support requests" },
    ],
    scope: [
      "Product strategy",
      "UX writing",
      "Mobile interface design",
      "Accessibility",
      "Design system",
      "Beta testing",
    ],
    stack: ["Figma", "React Native", "TypeScript", "Supabase", "Expo", "TestFlight"],
    gallery: [
      {
        title: "The daily check-in",
        caption:
          "One small, flexible moment of noticing — designed to be worth returning to after a missed week.",
        src: "/images/work/aster-cover.webp",
        alt: "A person practising yoga by the sea at sunrise",
      },
      {
        title: "Patterns, not scores",
        caption:
          "Gentle visualisations show change over time without turning a body into a performance metric.",
        src: "/images/work/aster-2.webp",
        alt: "A close-up of orange wildflowers against a blue sky",
      },
      {
        title: "The appointment report",
        caption:
          "A concise, human summary that helps a person walk into a consultation with better questions.",
        src: "/images/work/aster-3.webp",
        alt: "Hands holding a small amber medicine bottle in low light",
      },
    ],
    seoDescription:
      "Aster is a calmer digital health companion for long-term conditions. A mobile product design case study by Elias Caelum.",
  },
  {
    slug: "nocturne",
    title: "Nocturne",
    subtitle: "A record label with its own frequency",
    year: "2023",
    client: "Nocturne Records",
    industry: "Independent music",
    role: "Brand designer & creative developer",
    timeline: "9 weeks",
    team: "1 designer, 1 developer, label team",
    categories: ["Brand", "Design Systems"],
    featured: false,
    summary:
      "An independent label’s first complete identity: a visual system built to move across sleeves, screens and rooms without losing its pulse.",
    intro:
      "Nocturne releases music that lives between ambient, jazz and late-night electronics. They had impeccable taste, a growing roster and no visual language beyond a folder of borrowed typefaces. The identity needed to feel like the records: spacious, tactile, a little mysterious.",
    cover: {
      src: "/images/work/nocturne-cover.webp",
      alt: "A close-up stack of vintage vinyl records and a turntable stylus",
    },
    story: {
      challenge: [
        "Independent labels operate on instinct and limited time. The brand had to be expressive enough to make each release feel special, systematic enough to be applied by a small team, and flexible enough to survive being printed on a 12-inch sleeve, a cassette and a phone screen.",
        "The artists had strong visual instincts of their own. The system had to hold them together without flattening them — a label identity that frames rather than overpowers.",
      ],
      approach: [
        {
          title: "The label as a room",
          body: "We designed a single spatial motif — an ellipse that reads as a record, a stage light and an architectural opening depending on scale. Everything else is type, colour and image, used sparingly.",
        },
        {
          title: "A system of sleeves",
          body: "Each release gets a colour from a shared spectrum, a custom typographic lockup and a consistent rhythm of credits. Artists keep their own imagery; the label provides the frame.",
        },
        {
          title: "One frequency online",
          body: "The website is part archive, part listening room. Records can be played in place, read about, and bought without leaving the atmosphere. Motion is slow and physical, like a needle finding a groove.",
        },
      ],
      solution: [
        "Nocturne now has a coherent identity across physical and digital releases: a type system, a sleeve grid, a colour spectrum, a set of motion principles and a website that the label manages themselves.",
        "Every new release adds to the system rather than starting over. The catalogue feels like one label and six worlds — which is exactly what it is.",
      ],
      outcome:
        "The first pressing under the new identity sold out its run, and the website became an unlikely destination: people came for the records and stayed for the liner notes.",
    },
    results: [
      { value: "3 days", label: "First pressing sold out" },
      { value: "18k", label: "Monthly listeners at launch" },
      { value: "100%", label: "Accessible colour pairings" },
    ],
    scope: [
      "Brand strategy",
      "Visual identity",
      "Sleeve system",
      "Web design & build",
      "Motion principles",
      "Brand guidelines",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Web Audio API", "Motion"],
    gallery: [
      {
        title: "The catalogue",
        caption:
          "A tactile archive: sleeves, labels and a shared visual rhythm that lets each artist stay themselves.",
        src: "/images/work/nocturne-cover.webp",
        alt: "Vintage vinyl records stacked beside a turntable",
      },
      {
        title: "The room",
        caption:
          "A live identity built to move across sleeves, screens and rooms without losing its pulse.",
        src: "/images/work/nocturne-2.webp",
        alt: "A performer silhouetted against smoke and coloured stage light",
      },
      {
        title: "The studio",
        caption:
          "The website treats the catalogue like a record shop: browse, play and read without leaving the atmosphere.",
        src: "/images/work/nocturne-3.webp",
        alt: "A sunlit music studio with guitars and recording equipment",
      },
    ],
    seoDescription:
      "Nocturne is a complete brand identity and digital listening room for an independent record label. A brand and web case study by Elias Caelum.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(
  current: Project,
  limit = 2,
): Project[] {
  return projects
    .filter(
      (project) =>
        project.slug !== current.slug &&
        project.categories.some((category) =>
          current.categories.includes(category),
        ),
    )
    .slice(0, limit);
}
