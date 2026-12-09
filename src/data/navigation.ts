export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const primaryNavigation: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Journal", href: "/blog" },
];

export const menuNavigation: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/", description: "Return to the beginning" },
      { label: "Selected work", href: "/work", description: "Case studies, 2023—2026" },
      { label: "About", href: "/about", description: "The person behind the pixels" },
      { label: "Services", href: "/services", description: "Ways we can work together" },
    ],
  },
  {
    title: "Profile",
    links: [
      { label: "Skills & expertise", href: "/skills", description: "What I bring to a team" },
      { label: "Experience", href: "/experience", description: "A decade of making" },
      { label: "Education", href: "/education", description: "Training and credentials" },
      { label: "Testimonials", href: "/testimonials", description: "Words from collaborators" },
      { label: "Résumé", href: "/resume", description: "The printable version" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Journal", href: "/blog", description: "Notes on design and code" },
      { label: "Free template", href: "/free-portfolio-template", description: "Download the source, free" },
      { label: "FAQ", href: "/faq", description: "Answers to good questions" },
      { label: "Contact", href: "/contact", description: "Start a conversation" },
    ],
  },
];

export const footerNavigation: { title: string; links: NavLink[] }[] = [
  {
    title: "Sitemap",
    links: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Skills", href: "/skills" },
      { label: "Experience", href: "/experience" },
      { label: "Education", href: "/education" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Testimonials", href: "/testimonials" },
      { label: "Journal", href: "/blog" },
      { label: "Résumé", href: "/resume" },
      { label: "Free template", href: "/free-portfolio-template" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
      { label: "RSS feed", href: "/rss.xml" },
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "Dribbble", href: "https://dribbble.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
] as const;
