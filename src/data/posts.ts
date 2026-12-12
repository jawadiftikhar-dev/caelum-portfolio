import type { Post, PostCategory } from "@/lib/types";

export const postCategories: PostCategory[] = [
  "Design",
  "Engineering",
  "Craft",
  "Notes",
];

export const posts: Post[] = [
  {
    slug: "the-case-for-quieter-interfaces",
    title: "The case for quieter interfaces",
    excerpt:
      "Software is getting louder. More badges, more prompts, more personality. The most valuable thing a digital product can offer now might be silence.",
    category: "Design",
    date: "2026-11-18",
    readingTime: "6 min read",
    featured: true,
    image: {
      src: "/images/journal/quiet-interfaces.webp",
      alt: "A geometric modern building in soft light against a pale sky",
    },
    seoDescription:
      "Why quieter interfaces earn more trust, and how to design for attention without shouting — an essay on calm digital product design by Elias Caelum.",
    content: [
      {
        type: "paragraph",
        text: "Open a typical product today and count the things asking for your attention. The onboarding card, the feature announcement, the streak counter, the red dot, the friendly assistant hovering in the corner. Each one was added with a reasonable justification. Together they form a kind of visual weather: always something moving, always someone talking.",
      },
      {
        type: "paragraph",
        text: "We have confused presence with value. A product that constantly reminds you it exists is not necessarily a product that is working for you. Often it is a product that does not trust its own usefulness.",
      },
      {
        type: "heading",
        text: "Attention is the material",
      },
      {
        type: "paragraph",
        text: "Every interface is an allocation of attention. When we add a banner, we are not adding pixels; we are taking a small amount of someone’s capacity away from the thing they came to do. Most design processes have no line item for that cost. We review whether an element is clear, whether it fits the system, whether the client likes it. We rarely ask what it displaces.",
      },
      {
        type: "paragraph",
        text: "A quieter interface begins with that question. Not ‘how do we make this visible?’ but ‘is this worth interrupting for?’ The answer is often no — and that is not a failure of design. It is the design working.",
      },
      {
        type: "quote",
        text: "The best interfaces do not demand attention. They return it.",
      },
      {
        type: "heading",
        text: "Quiet is not the same as bland",
      },
      {
        type: "paragraph",
        text: "There is a misunderstanding that calm means beige. It doesn’t. Quiet is a matter of hierarchy and rhythm, not colour. A page can be wildly expressive and still know when to stop talking. Think of a well-made book: the typography might be dramatic, the paper tactile, the image enormous — but nothing competes for the same moment.",
      },
      {
        type: "list",
        items: [
          "Decide what the page is for before deciding what goes on it.",
          "Let one element be the loudest thing. Give everything else a lower volume.",
          "Prefer context over announcement: show a change where it matters, not everywhere at once.",
          "Make interruptions occasional and valuable. A notification that always appears is not a notification.",
          "Use motion to explain change, not to demonstrate that animation exists.",
        ],
      },
      {
        type: "heading",
        text: "Designing the hush",
      },
      {
        type: "paragraph",
        text: "In practice, restraint needs structure. We build products from components, and components accumulate behaviours: a toast that fires here, a tooltip that appears there, a hover state that expands into a small performance. Quiet design is as much a governance problem as an aesthetic one. It requires defaults that protect attention and a team willing to ask, every time, whether a new signal deserves to exist.",
      },
      {
        type: "callout",
        title: "A useful test",
        text: "For every element that asks for attention, remove it in the design and ask what is lost. If the answer is ‘a feature the business wants to promote’ rather than ‘something the user needs right now’, it belongs somewhere else in the experience.",
      },
      {
        type: "heading",
        text: "The trust dividend",
      },
      {
        type: "paragraph",
        text: "When a product stops shouting, people lean in. The interface starts to feel like a place rather than a feed. You notice the type, the pacing, the small confirmation that appears exactly once. There is room to think. And thinking is, after all, what most software is for.",
      },
      {
        type: "paragraph",
        text: "The loudest product in a category rarely wins for long. The one that respects the person using it tends to stay. Quiet is not a style. It is a decision about what you believe attention is worth.",
      },
    ],
  },
  {
    slug: "design-engineering-defined",
    title: "Design engineering, defined",
    excerpt:
      "It is not a designer who knows some CSS. It is a way of working that keeps decisions alive from the first sketch to the shipped product.",
    category: "Engineering",
    date: "2026-10-27",
    readingTime: "7 min read",
    image: {
      src: "/images/journal/design-engineering.webp",
      alt: "Abstract cobalt and lime light reflecting across dark glass and brushed metal",
    },
    seoDescription:
      "What design engineering actually is, why the role is more than design plus code, and how it changes the quality of digital products. By Elias Caelum.",
    content: [
      {
        type: "paragraph",
        text: "The job title has become fashionable, which is usually the point at which a job title stops meaning anything. Design engineer can describe a front-end developer with an interest in typography, a product designer who can edit a component, or a full-stack generalist who is the only person available. None of those are quite the point.",
      },
      {
        type: "paragraph",
        text: "The role exists because a set of decisions gets lost between design and production. Not because either side is careless, but because the handoff is a translation, and translation loses things. Design engineering is an attempt to keep the original voice.",
      },
      {
        type: "heading",
        text: "The gap is real",
      },
      {
        type: "paragraph",
        text: "A static design can hold a dozen unstated assumptions: that the viewport is generous, that the content is short, that the typeface will load, that the motion will feel the same on a five-year-old phone. The developer receives the pictures and the spirit, makes a hundred sensible local decisions, and ships something that is faithful in screenshots but not in feeling.",
      },
      {
        type: "paragraph",
        text: "The answer is not a more detailed spec. It is earlier contact between the design and the conditions of its existence. Real content. Real breakpoints. Real latency. A design engineer moves the decision-making closer to the material, while there is still time to change the design.",
      },
      {
        type: "quote",
        text: "A design is not what you hand over. It is what survives the journey.",
      },
      {
        type: "heading",
        text: "What the work actually looks like",
      },
      {
        type: "paragraph",
        text: "In practice, the role shifts depending on the project. Some weeks are unmistakably design: structuring a flow, setting a type scale, resolving a tricky interaction. Some weeks are unmistakably engineering: wiring a CMS, profiling a page, fixing a focus trap. The value is not that one person can do both jobs. It is that no decision has to wait for a meeting between them.",
      },
      {
        type: "list",
        items: [
          "Prototype the interaction before committing to the screen.",
          "Define tokens in the medium that will render them, not a separate one.",
          "Make the empty, loading and error states part of the first design, not the last.",
          "Treat performance as a visual property. It is part of how the work feels.",
          "Document the reasoning, not just the result.",
        ],
      },
      {
        type: "heading",
        text: "Not a replacement for specialists",
      },
      {
        type: "paragraph",
        text: "There is a version of this argument that suggests one person should do everything. That version produces tired work and exhausted people. Deep engineering, deep brand thinking and deep motion design are crafts in their own right. A design engineer is most useful as a seam — someone who can hold a decision across disciplines and knows when to call in a specialist who will make it better.",
      },
      {
        type: "callout",
        title: "A practical definition",
        text: "A design engineer is accountable for the felt quality of an interface from concept to production. Not every line of code, not every pixel — but the continuity between them.",
      },
      {
        type: "heading",
        text: "Why teams hire for it",
      },
      {
        type: "paragraph",
        text: "When teams hire a design engineer, they are often not buying a new skill set so much as removing a class of failure: the drift between what was imagined and what was built. That drift is expensive. It shows up as endless QA, lost details and the quiet disappointment of a launch that looks right but feels ordinary.",
      },
      {
        type: "paragraph",
        text: "The title will probably be absorbed into something else within a few years. The need behind it will not. Somebody has to care about the whole distance.",
      },
    ],
  },
  {
    slug: "motion-with-manners",
    title: "Motion with manners",
    excerpt:
      "Animation should explain, orient or delight — ideally in that order. A field guide to motion that respects the person watching it.",
    category: "Craft",
    date: "2026-10-02",
    readingTime: "5 min read",
    image: {
      src: "/images/journal/motion-with-manners.webp",
      alt: "A winding road through a red rock landscape",
    },
    seoDescription:
      "A practical guide to purposeful interface motion — timing, easing, accessibility and restraint. Written by design engineer Elias Caelum.",
    content: [
      {
        type: "paragraph",
        text: "Most interface animation is a nervous habit. A dropdown bounces because it can. A card lifts on hover because every card lifts on hover. A page fades in slowly enough to feel premium and long enough to feel broken. We notice the effect; we rarely ask what it is doing.",
      },
      {
        type: "paragraph",
        text: "Motion is one of the few tools in an interface that can do three different jobs at once: explain a change, guide attention and communicate character. When it does none of them, it is decoration — and decoration has a performance cost, an accessibility cost and, increasingly, an emotional cost.",
      },
      {
        type: "heading",
        text: "Start with a reason",
      },
      {
        type: "paragraph",
        text: "Before choosing a duration or an easing curve, name the job. Is this motion showing where something came from? Confirming that an action happened? Creating a moment of pace between two ideas? A transition that opens a panel and one that celebrates a completed form have almost nothing in common, yet both often receive the same spring.",
      },
      {
        type: "list",
        items: [
          "Orient: help the eye understand a change in space or state.",
          "Confirm: make cause and effect feel connected.",
          "Direct: move attention to what matters next.",
          "Delight: add character without asking for effort.",
        ],
      },
      {
        type: "paragraph",
        text: "If you cannot place an animation in one of those categories, it is probably a candidate for deletion.",
      },
      {
        type: "quote",
        text: "Good motion is noticed only when it is absent. Great motion is felt without being noticed at all.",
      },
      {
        type: "heading",
        text: "The physics of politeness",
      },
      {
        type: "paragraph",
        text: "Our eyes are extremely good at reading weight. A sheet that slides from the bottom should feel like it has mass. A button that expands should originate from the button. A page that fades up should not take longer than it takes to read the first line. The details are less about taste than about coherence.",
      },
      {
        type: "paragraph",
        text: "I use three practical rules. Keep functional transitions under 300 milliseconds unless distance demands otherwise. Let exits be faster than entrances. Never animate something the user is already trying to read. These are not laws; they are manners.",
      },
      {
        type: "heading",
        text: "Design for the person who doesn’t want it",
      },
      {
        type: "paragraph",
        text: "For some people, motion causes nausea or disorientation. For others, it steals the time they need to process. A reduced-motion mode is not a nice-to-have feature at the end; it is a second design of the same experience. It should still be beautiful. The reveal might become a fade, the parallax might become stillness, the carousel might become a plain list. The story survives.",
      },
      {
        type: "callout",
        title: "Test in the body",
        text: "Watch the interaction ten times in a row. If the tenth time feels like noise, the first time was probably too loud. Motion should wear well, like a ring rather than a jingle.",
      },
      {
        type: "paragraph",
        text: "When motion is well mannered, it almost disappears into the experience. It becomes part of how the product thinks — a small, consistent choreography that makes the abstract feel physical and the digital feel less brittle. That is not a flourish. It is craft.",
      },
    ],
  },
  {
    slug: "typography-is-a-system",
    title: "Typography is a system, not a style",
    excerpt:
      "Type choices are not a mood board decision. They are a set of relationships that either hold under pressure or fall apart on the second page.",
    category: "Craft",
    date: "2026-09-12",
    readingTime: "8 min read",
    image: {
      src: "/images/journal/typography-system.webp",
      alt: "A hand holding a small stack of books against a warm white wall",
    },
    seoDescription:
      "How to build a typographic system for digital products — scale, measure, pairing and the details that make type hold up under pressure. By Elias Caelum.",
    content: [
      {
        type: "paragraph",
        text: "Most conversations about typography begin with a typeface. Mine usually begin with a question: what is this text here to do? A headline on a homepage, a legal disclaimer and a dashboard number are three different jobs. They share a type system, but not the same expression of it.",
      },
      {
        type: "paragraph",
        text: "A typographic system is the network of relationships between size, weight, measure, leading and rhythm. Get those relationships right and almost any competent typeface will work. Get them wrong and even the most expensive licence cannot save the page.",
      },
      {
        type: "heading",
        text: "The scale is a promise",
      },
      {
        type: "paragraph",
        text: "A type scale is not just a set of sizes. It encodes hierarchy: what the page believes is important. When a scale has too many steps, hierarchy becomes ambiguous and the designer starts making local exceptions. After enough exceptions, there is no system left, only a series of decisions that happen to look consistent in one screenshot.",
      },
      {
        type: "paragraph",
        text: "I prefer a small scale with strong jumps. For editorial work, the display size can be many times larger than body text; the contrast itself does the work. For product interfaces, the jumps are smaller and density matters more. In both cases, the scale should be expressed as tokens so that the same relationships survive across pages and components.",
      },
      {
        type: "quote",
        text: "Typography is the interface’s tone of voice. You cannot improvise it on every sentence.",
      },
      {
        type: "heading",
        text: "Measure and leading are design decisions",
      },
      {
        type: "paragraph",
        text: "Web designers love to adjust letter-spacing on display type and ignore everything that happens below it. But the reading experience lives in the body. A measure of roughly 60–75 characters, a leading that responds to the measure, and consistent paragraph spacing will do more for perceived quality than a fashionable font.",
      },
      {
        type: "list",
        items: [
          "Set a comfortable measure before choosing a type size. The two are a pair.",
          "Tighten leading as size increases; loosen it as line length increases.",
          "Use alignment to create rhythm, not just neatness. Left-aligned text is usually the most readable.",
          "Test with real content: long names, dates, numbers, empty states — not Lorem Ipsum.",
          "Limit yourself to two families. Distinction is created by use, not quantity.",
        ],
      },
      {
        type: "heading",
        text: "Pairing is a matter of contrast",
      },
      {
        type: "paragraph",
        text: "A serif and a sans-serif are not automatically a pair. What makes a pairing work is a clear division of labour: one voice for display and one for function, each with enough character to be recognisable and enough restraint to coexist. In this portfolio, Instrument Serif carries editorial emphasis while Geist handles the working text. The relationship is intentionally asymmetric.",
      },
      {
        type: "callout",
        title: "A typographic health check",
        text: "Remove all colour and imagery from the page. If the hierarchy still reads clearly, the typography is doing its job. If not, no amount of art direction will fix it.",
      },
      {
        type: "heading",
        text: "The system is a form of care",
      },
      {
        type: "paragraph",
        text: "Strong typographic systems make a product feel considered even when the content changes, the screen shrinks or a new feature arrives six months later. They create a kind of confidence: the page knows what it is. That is why type is never just a style choice. It is the architecture of how the work speaks.",
      },
    ],
  },
  {
    slug: "what-a-design-system-owes-its-users",
    title: "What a design system owes its users",
    excerpt:
      "A design system is not a component library. It is a set of promises — and the teams using it are the people most often forgotten.",
    category: "Design",
    date: "2026-08-21",
    readingTime: "6 min read",
    image: {
      src: "/images/journal/design-systems-users.webp",
      alt: "A bright, open studio with floor-to-ceiling windows and a long table",
    },
    seoDescription:
      "Design systems should serve the teams who use them. A practical essay on governance, adoption and building a system people trust. By Elias Caelum.",
    content: [
      {
        type: "paragraph",
        text: "Every design system has two audiences. The people who use the product, who should experience consistency without noticing the machinery. And the people who build the product, who need the system to make their work faster, clearer and less lonely. Most systems are designed for the first audience and merely tolerated by the second.",
      },
      {
        type: "paragraph",
        text: "That is a problem, because a design system that is not adopted does not exist. A library can be complete, documented and beautiful; if a product team routes around it on a Tuesday afternoon, it has failed as a system.",
      },
      {
        type: "heading",
        text: "A system is a set of promises",
      },
      {
        type: "paragraph",
        text: "When a team uses a component, they are making a bet: that it will behave predictably, that it will not fight their layout, that it will be maintained, that the decisions inside it have been considered. A system earns trust by keeping those promises consistently — and loses it faster than it earned it.",
      },
      {
        type: "list",
        items: [
          "If a component exists, it should cover the states people actually encounter.",
          "If a rule matters, the tooling should make the right thing easier than the wrong thing.",
          "If something changes, the change should be visible and explainable.",
          "If a team needs an exception, there should be a route to make it without shame.",
        ],
      },
      {
        type: "quote",
        text: "A design system is not a library of answers. It is an agreement about how to ask better questions.",
      },
      {
        type: "heading",
        text: "Adoption is a design problem",
      },
      {
        type: "paragraph",
        text: "We tend to treat adoption as communication: publish a Figma link, run a workshop, write a Slack announcement. But adoption is shaped by incentives. If a component is harder to use than building from scratch, teams will build from scratch. If the documentation does not answer the question in front of them, they will ask a colleague — and the system will slowly become folklore.",
      },
      {
        type: "paragraph",
        text: "The best systems I have worked on invest as much in the path to the component as in the component itself. Good names, searchable docs, live examples, sensible defaults, an obvious way to contribute. Boring things, mostly. But boring is what scale requires.",
      },
      {
        type: "heading",
        text: "Governance without gatekeeping",
      },
      {
        type: "paragraph",
        text: "A system needs a point of view and a way to evolve. That means a small group with the authority to say no, and a clear process for saying maybe. It also means releasing control in useful places: letting product teams compose the primitives, while the system team protects the underlying decisions.",
      },
      {
        type: "callout",
        title: "Measure what matters",
        text: "Count how often teams route around the system. The number is more honest than adoption dashboards. Every workaround is a message about a promise that did not hold.",
      },
      {
        type: "heading",
        text: "The quiet outcome",
      },
      {
        type: "paragraph",
        text: "When a system works, you stop hearing about it. The product feels coherent. New designers ship sooner. Engineers spend less time rebuilding the same dropdown. Nobody writes a case study about the meeting that didn’t happen. But that is the point: a design system is successful when it returns time and attention to the work that actually needs human judgement.",
      },
    ],
  },
  {
    slug: "a-portfolio-should-think-like-a-product",
    title: "A portfolio should think like a product",
    excerpt:
      "Your portfolio is not a gallery of everything you have made. It is a small piece of software with a job to do — and a user with very little time.",
    category: "Notes",
    date: "2026-07-30",
    readingTime: "5 min read",
    image: {
      src: "/images/journal/portfolio-as-product.webp",
      alt: "Two people reviewing work together on a laptop",
    },
    seoDescription:
      "How to approach a design portfolio like a product: audience, positioning, information architecture and proof. An essay by Elias Caelum.",
    content: [
      {
        type: "paragraph",
        text: "Designers often build portfolios the way they wish clients would brief them: a little mood board, a lot of beautiful images and an assumption that the audience will intuitively understand the value. Then we are surprised when someone scans it for thirty seconds and leaves.",
      },
      {
        type: "paragraph",
        text: "A portfolio is a product. It has a user, a problem, a limited attention budget and a conversion event. Treating it that way does not make it less creative. It gives the creativity somewhere to land.",
      },
      {
        type: "heading",
        text: "Start with the person, not the work",
      },
      {
        type: "paragraph",
        text: "The first question is not ‘which projects am I most proud of?’ It is ‘who needs to believe what after visiting?’ A hiring manager wants evidence of judgement and collaboration. A founder wants confidence that you can solve their specific class of problem. A peer wants to see craft and a point of view. These audiences can share a portfolio, but the hierarchy has to be designed.",
      },
      {
        type: "quote",
        text: "A portfolio is not a record of what you made. It is an argument for how you think.",
      },
      {
        type: "heading",
        text: "Proof over polish",
      },
      {
        type: "paragraph",
        text: "Beautiful screens are the entry fee, not the argument. The work that gets remembered shows the distance travelled: the constraint, the decision, the trade-off, the result. A case study with one honest before-and-after and a clear explanation of why beats twenty polished mockups with no reasoning.",
      },
      {
        type: "list",
        items: [
          "Name the problem in the client’s language, not yours.",
          "Show one or two key decisions in detail rather than every screen at the same size.",
          "Be specific about your role. ‘We’ hides the thing the reader is trying to evaluate.",
          "Include a result, even if it is qualitative. What changed for the user or the business?",
          "Edit. The strongest portfolios are defined by what they leave out.",
        ],
      },
      {
        type: "heading",
        text: "Build for the second visit",
      },
      {
        type: "paragraph",
        text: "Most portfolio decisions are made for the first five seconds. That is useful, but a portfolio also has to survive the diligent reader who opens three case studies in separate tabs and sends one to a colleague. Navigation, page speed, readable typography and a coherent story across projects are not extras. They are the product working.",
      },
      {
        type: "callout",
        title: "The one-sentence test",
        text: "Ask a stranger what you do and who you do it for after thirty seconds on your homepage. If the answers are vague, the product has a positioning problem, not a visual one.",
      },
      {
        type: "heading",
        text: "Make it yours",
      },
      {
        type: "paragraph",
        text: "There is a final contradiction worth holding. A portfolio should be strategic and user-centred, and it should also be unmistakably yours. The best ones are not optimised into anonymity. They make a choice — about type, pace, colour, humour, honesty — that only their author would make. Strategy gives that choice room to be seen. Without it, personality is just noise.",
      },
      {
        type: "paragraph",
        text: "Think like a product. Then make it personal.",
      },
    ],
  },
];

export const featuredPost = posts.find((post) => post.featured) ?? posts[0];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: Post, limit = 2): Post[] {
  return posts
    .filter(
      (candidate) =>
        candidate.slug !== post.slug && candidate.category === post.category,
    )
    .concat(posts.filter((candidate) => candidate.slug !== post.slug))
    .filter(
      (candidate, index, list) =>
        list.findIndex((item) => item.slug === candidate.slug) === index,
    )
    .slice(0, limit);
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter((post) => post.category === category);
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
