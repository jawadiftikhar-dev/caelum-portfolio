import type { SkillGroup } from "@/lib/types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Product & UX",
    description:
      "The thinking before the pixels: what to make, who it serves and how it should behave.",
    skills: [
      { name: "Product strategy", level: 92 },
      { name: "Information architecture", level: 95 },
      { name: "Interaction design", level: 96 },
      { name: "Design systems", level: 94 },
      { name: "Prototyping", level: 91 },
      { name: "Research synthesis", level: 84 },
    ],
  },
  {
    title: "Engineering",
    description:
      "Production front-end with the design decisions intact, from tokens to the final accessibility pass.",
    skills: [
      { name: "React & Next.js", level: 94 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 96 },
      { name: "Framer Motion", level: 92 },
      { name: "Accessibility", level: 88 },
      { name: "Headless CMS", level: 85 },
      { name: "WebGL & canvas", level: 72 },
      { name: "Node & APIs", level: 76 },
    ],
  },
  {
    title: "Brand & visual",
    description:
      "A visual language with a point of view — and enough range to live everywhere it needs to.",
    skills: [
      { name: "Art direction", level: 89 },
      { name: "Typography", level: 94 },
      { name: "Visual identity", level: 87 },
      { name: "Editorial layout", level: 93 },
      { name: "Motion design", level: 88 },
      { name: "Photography direction", level: 80 },
    ],
  },
  {
    title: "Collaboration",
    description:
      "The parts that never make the case study but decide how good the work can be.",
    skills: [
      { name: "Workshop facilitation", level: 88 },
      { name: "Writing & narrative", level: 84 },
      { name: "Mentoring", level: 85 },
      { name: "Client communication", level: 94 },
      { name: "Design critique", level: 90 },
    ],
  },
];

export const toolGroups = [
  {
    title: "Design",
    tools: ["Figma", "FigJam", "Adobe Illustrator", "Adobe Photoshop", "Blender", "DaVinci Resolve"],
  },
  {
    title: "Build",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity", "Supabase", "Vercel"],
  },
  {
    title: "Studio",
    tools: ["Notion", "Linear", "GitHub", "Storybook", "Raycast", "Loom"],
  },
];

export const expertiseAreas = [
  "Product strategy",
  "UX & interaction design",
  "Design systems",
  "Next.js engineering",
  "Brand identity",
  "Creative development",
  "Typography",
  "Accessibility",
  "Motion design",
  "Editorial design",
];
