import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { faqs } from "@/data/faqs";
import { primaryNavigation, menuNavigation } from "@/data/navigation";

export type SearchItem = {
  title: string;
  description: string;
  category: "Page" | "Project" | "Service" | "Journal" | "FAQ";
  href: string;
  keywords?: string;
  image?: { src: string; alt: string };
};

const staticPages: SearchItem[] = [
  {
    title: "Home",
    description: "Independent design engineer in Lisbon — selected work and services.",
    category: "Page",
    href: "/",
    keywords: "elias caelum portfolio design engineer",
  },
  {
    title: "About",
    description: "The story, values and working philosophy behind the practice.",
    category: "Page",
    href: "/about",
    keywords: "bio story mission values lisbon",
  },
  {
    title: "Work",
    description: "Six case studies across product, brand, web and mobile.",
    category: "Page",
    href: "/work",
    keywords: "portfolio projects case studies selected work",
  },
  {
    title: "Services",
    description: "Product design, design engineering, brand identity and creative development.",
    category: "Page",
    href: "/services",
    keywords: "hire freelance offering engagement",
  },
  {
    title: "Skills & expertise",
    description: "The capabilities, tools and technologies behind the work.",
    category: "Page",
    href: "/skills",
    keywords: "stack tools technologies capabilities",
  },
  {
    title: "Experience",
    description: "A decade of product design and engineering, from Lisbon to Berlin.",
    category: "Page",
    href: "/experience",
    keywords: "career work history timeline cv",
  },
  {
    title: "Education & certifications",
    description: "Formal training, professional development and credentials.",
    category: "Page",
    href: "/education",
    keywords: "degree course certificate iaap",
  },
  {
    title: "Testimonials",
    description: "Words from founders, product leaders and collaborators.",
    category: "Page",
    href: "/testimonials",
    keywords: "reviews clients feedback references",
  },
  {
    title: "Résumé",
    description: "The concise, printable career story — downloadable as a PDF.",
    category: "Page",
    href: "/resume",
    keywords: "cv download pdf",
  },
  {
    title: "Free portfolio template",
    description:
      "Download this Next.js portfolio template — free, open source and ready for GitHub Pages.",
    category: "Page",
    href: "/free-portfolio-template",
    keywords:
      "free portfolio template nextjs theme download open source github pages",
  },
  {
    title: "Journal",
    description: "Essays and notes on design, engineering and craft.",
    category: "Page",
    href: "/blog",
    keywords: "blog writing articles",
  },
  {
    title: "Contact",
    description: "Start a project conversation with Elias.",
    category: "Page",
    href: "/contact",
    keywords: "email enquiry hire availability",
  },
  {
    title: "FAQ",
    description: "Practical answers about process, pricing and working together.",
    category: "Page",
    href: "/faq",
    keywords: "questions process investment aftercare",
  },
];

const navPages: SearchItem[] = [
  ...primaryNavigation,
  ...menuNavigation.flatMap((group) => group.links),
]
  .filter(
    (link, index, all) => all.findIndex((item) => item.href === link.href) === index,
  )
  .filter(
    (link) => !staticPages.some((page) => page.href === link.href),
  )
  .map((link) => ({
    title: link.label,
    description: link.description ?? `A page from the Caelum studio.`,
    category: "Page" as const,
    href: link.href,
  }));

export const searchIndex: SearchItem[] = [
  ...staticPages,
  ...navPages,
  ...projects.map((project) => ({
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    category: "Project" as const,
    href: `/work/${project.slug}`,
    keywords: [
      project.client,
      project.industry,
      ...project.categories,
      ...project.stack,
    ].join(" "),
    image: project.cover,
  })),
  ...services.map((service) => ({
    title: service.title,
    description: service.description,
    category: "Service" as const,
    href: `/services/${service.slug}`,
    keywords: service.bestFor.join(" "),
  })),
  ...posts.map((post) => ({
    title: post.title,
    description: post.excerpt,
    category: "Journal" as const,
    href: `/blog/${post.slug}`,
    keywords: `${post.category} ${post.content
      .map((block) => ("text" in block ? block.text : ""))
      .join(" ")}`,
    image: post.image,
  })),
  ...faqs.map((faq) => ({
    title: faq.question,
    description: faq.answer.slice(0, 160),
    category: "FAQ" as const,
    href: `/faq#${faq.id}`,
    keywords: `${faq.category} ${faq.answer} ${faq.keywords ?? ""}`,
  })),
].filter(
  (item, index, all) =>
    all.findIndex((candidate) => candidate.href === item.href) === index,
);
