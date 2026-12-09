import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const siteOrigin = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://eliascaelum.com"
).replace(/\/$/, "");

/** The public origin including the GitHub Pages project path, when present. */
export const siteUrl = `${siteOrigin}${basePath}`;

/** True when the site is built as a static export for GitHub Pages. */
export const isStaticExport =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

/**
 * Prefix a file in /public for deployments that live under a sub-path.
 * Next.js applies `basePath` to links and framework assets automatically,
 * but not to hand-authored <img>, download or manifest URLs.
 */
export function withBasePath(path: string) {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

export function absoluteUrl(path = "") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function headingId(text: string, index: number) {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return `${slug}-${index}`;
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function padNumber(value: number, length = 2) {
  return String(value).padStart(length, "0");
}

export function readingTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}
