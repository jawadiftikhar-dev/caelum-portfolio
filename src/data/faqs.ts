import type { Faq } from "@/lib/types";

export const faqs: Faq[] = [
  {
    id: "what-kind-of-projects",
    category: "Working together",
    question: "What kind of projects do you take on?",
    answer:
      "Most of my work sits between product design and front-end engineering: digital products, brand-led websites and design systems for teams who care about craft. I’m particularly useful when a project needs strategy, interface design and production code in one continuous thread. I don’t take on pure logo jobs, long-term embedded staffing or projects where design is treated as decoration at the end.",
  },
  {
    id: "availability",
    category: "Working together",
    question: "When are you available?",
    keywords: "availability available booking start timeline waitlist capacity schedule",
    answer:
      "I’m currently booking new engagements from February 2027. I keep two project slots open at a time so that every partner gets proper attention. If you have a tight timeline, tell me in your enquiry — I occasionally hold a shorter slot for discovery work or advisory engagements.",
  },
  {
    id: "team-vs-solo",
    category: "Working together",
    question: "Do you work alone or with a team?",
    answer:
      "The core work is done by me. When a project needs specialist motion design, 3D, photography, copywriting or additional engineering, I bring in people I’ve worked with for years and manage them as part of the project. You get one point of contact and a team assembled for the work, without an agency layer or inflated overhead.",
  },
  {
    id: "existing-team",
    category: "Working together",
    question: "Can you work alongside our existing design team?",
    answer:
      "Yes — some of my best work happens as a partner to an in-house team. I can lead a specific stream, act as a senior design pair, build a system your team will run, or help define the bar before you hire. I’ll be direct about where I add value and where your team is better placed.",
  },
  {
    id: "process",
    category: "Process",
    question: "What does your process look like?",
    answer:
      "Every project starts with a short discovery phase: goals, users, constraints and the smallest version worth making. Then we move into structure and design, working in weekly cycles with visible progress and honest reviews. Design and code develop in parallel. We close with a launch, a handover and a measured first month. There are no big reveals and no long silences.",
  },
  {
    id: "timeline",
    category: "Process",
    question: "How long does a project take?",
    answer:
      "A focused brand and website project typically runs six to ten weeks. A product design engagement is usually ten to fourteen weeks, depending on scope and how much discovery is needed. Design engineering-only builds can be four to eight weeks. I’ll give you a realistic plan after our first conversation, not a number designed to win the job.",
  },
  {
    id: "design-and-build",
    category: "Process",
    question: "Do you design and build, or only design?",
    answer:
      "Both. I can take a project from strategy and design through to a production Next.js build, or work in whichever part of that arc you need. When I’m not building, I stay close to engineering through specs, design QA and direct collaboration, because that’s where the details are protected.",
  },
  {
    id: "feedback",
    category: "Process",
    question: "How do feedback and revisions work?",
    answer:
      "Feedback is structured into weekly reviews rather than an endless comment stream. We agree on the decision to be made at each stage, and you’ll always see the work in context. Two rounds of refinement are included at each major milestone. If the direction changes materially, we’ll scope it openly rather than absorb it silently.",
  },
  {
    id: "pricing",
    category: "Investment",
    question: "How do you price your work?",
    keywords:
      "pricing price cost costs budget budgets fees fee rate rates quote quotes money investment expensive how much",
    answer:
      "Most projects are fixed-scope and fixed-fee, based on the value of the outcome and the time required. After discovery I provide a clear proposal with phases, deliverables and a single total. For longer collaborations, I also offer monthly design partnerships. I don’t charge by the hour, because good thinking doesn’t arrive on a timesheet.",
  },
  {
    id: "payment",
    category: "Investment",
    question: "Do you require a deposit or offer payment plans?",
    keywords:
      "payment payments deposit instalments installments invoice billing schedule pricing",
    answer:
      "Projects are typically split into three payments: a deposit to reserve the slot, a payment at the midpoint and the balance before launch. For longer engagements I’m happy to agree a monthly schedule. Discovery sprints are paid in full upfront. Invoices are in euros and payable within 14 days.",
  },
  {
    id: "discovery",
    category: "Investment",
    question: "Can we start with something small?",
    answer:
      "Yes. Most partnerships begin with a one- or two-week discovery sprint: a focused piece of work that clarifies the problem, the opportunity and the right next step. It’s a paid engagement with a concrete output, and it can stand alone or lead into the full project.",
  },
  {
    id: "after-launch",
    category: "Aftercare",
    question: "What happens after launch?",
    answer:
      "Every project includes a handover: documented files, a walkthrough and a defined support window. I offer optional retainers for ongoing design and development, and I’m available for check-ins as the product meets real users. The goal is for your team to feel confident, not dependent.",
  },
  {
    id: "ownership",
    category: "Aftercare",
    question: "Who owns the work and the source files?",
    answer:
      "On final payment, you own the final designs, code and brand assets created for the project, along with the agreed usage rights. I retain the right to show the work in my portfolio unless we agree otherwise. Any third-party assets or fonts are licensed in your name and documented at handover.",
  },
  {
    id: "support",
    category: "Aftercare",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. A limited number of retainer partnerships are available each quarter for past clients and long-term collaborators. They typically cover a set number of days per month for design, development and product advice. I’ll only offer one if it genuinely suits the work.",
  },
  {
    id: "timezones",
    category: "Working together",
    question: "Do you work with clients in other time zones?",
    answer:
      "Regularly. I’m based in Lisbon (WET/WEST) and work comfortably with teams across Europe and North America. I keep a four-hour overlap with US East Coast and most of the working day with UK and Central Europe. Async communication is documented and deliberate, so time zones don’t become a tax on progress.",
  },
  {
    id: "enquiry",
    category: "Working together",
    question: "What should I include in my enquiry?",
    answer:
      "A short note about what you’re making, why it matters now and the outcome you’re hoping for. Rough timing, budget range and any constraints are helpful. You don’t need a perfect brief — that’s part of the work. If it looks like a fit, I’ll reply within two working days with a few questions and a suggested next step.",
  },
];

export const faqCategories = [
  "All",
  "Working together",
  "Process",
  "Investment",
  "Aftercare",
] as const;
