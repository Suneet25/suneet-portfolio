import type { MetadataRoute } from "next";
import { navLinks, posts, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...navLinks.map((l) => l.href)].map((path) => ({ url: `${site.url}${path}` }));
  const hosted = posts
    .filter((p) => !p.linkedin)
    .map((p) => ({ url: `${site.url}/posts/${p.slug}`, lastModified: p.date }));
  return [...pages, ...hosted];
}
