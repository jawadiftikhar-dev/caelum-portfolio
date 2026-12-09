export type ProjectCategory =
  | "Product"
  | "Brand"
  | "Web"
  | "Mobile"
  | "Design Systems";

export interface ProjectResult {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectShot extends ProjectImage {
  title: string;
  caption: string;
}

export interface CaseSection {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  client: string;
  industry: string;
  role: string;
  timeline: string;
  team: string;
  categories: ProjectCategory[];
  featured: boolean;
  summary: string;
  intro: string;
  cover: ProjectImage;
  story: {
    challenge: string[];
    approach: CaseSection[];
    solution: string[];
    outcome: string;
  };
  results: ProjectResult[];
  scope: string[];
  stack: string[];
  gallery: ProjectShot[];
  seoDescription: string;
}

export interface Service {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  intro: string[];
  icon: string;
  timeline: string;
  engagement: string;
  bestFor: string[];
  outcomes: string[];
  deliverables: { title: string; description: string }[];
  process: { title: string; description: string }[];
  relatedCategories: ProjectCategory[];
  seoDescription: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  projectSlug?: string;
  discipline: "Product" | "Brand" | "Web" | "Advisory";
  featured?: boolean;
}

export type PostCategory = "Design" | "Engineering" | "Craft" | "Notes";

export type PostBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  readingTime: string;
  featured?: boolean;
  image: { src: string; alt: string };
  content: PostBlock[];
  seoDescription: string;
}

export interface Role {
  period: string;
  start: string;
  end: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationEntry {
  period: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  distinction?: string;
}

export interface Certification {
  year: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: { name: string; level: number }[];
}

export interface Faq {
  id: string;
  category: "Working together" | "Process" | "Investment" | "Aftercare";
  question: string;
  answer: string;
  keywords?: string;
}
