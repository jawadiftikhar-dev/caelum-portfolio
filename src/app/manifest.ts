import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/utils";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const start = withBasePath("/");
  return {
    name: "Elias Caelum — Design Engineer",
    short_name: "Elias Caelum",
    description: siteConfig.description,
    id: start,
    start_url: start,
    scope: start,
    display: "standalone",
    background_color: "#eef0ea",
    theme_color: "#0b0f15",
    icons: [
      {
        src: withBasePath("/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: withBasePath("/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
