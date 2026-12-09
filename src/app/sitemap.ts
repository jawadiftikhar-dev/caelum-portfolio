import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { posts, postCategories } from "@/data/posts";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/skills", priority: 0.7, changeFrequency: "monthly" },
    { path: "/experience", priority: 0.7, changeFrequency: "monthly" },
    { path: "/education", priority: 0.6, changeFrequency: "yearly" },
    { path: "/testimonials", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resume", priority: 0.8, changeFrequency: "monthly" },
    {
      path: "/free-portfolio-template",
      priority: 0.9,
      changeFrequency: "monthly",
    },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];

  const now = new Date();
  const routeUrl = (path: string) => absoluteUrl(path ? `${path}/` : "/");

  return [
    ...staticRoutes.map((route) => ({
      url: routeUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projects.map((project) => ({
      url: routeUrl(`/work/${project.slug}`),
      lastModified: new Date(`${project.year}-11-01T10:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...services.map((service) => ({
      url: routeUrl(`/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: routeUrl(`/blog/${post.slug}`),
      lastModified: new Date(`${post.date}T10:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...postCategories.map((category) => ({
      url: routeUrl(`/blog/category/${category.toLowerCase()}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
