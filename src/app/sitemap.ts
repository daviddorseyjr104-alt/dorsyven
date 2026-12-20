import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { solutions } from "@/content/core";
import { articles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/industries", "/industries/industrial-robotics", "/industries/life-sciences", "/solutions",
    ...solutions.map((s) => `/solutions/${s.slug}`), "/technology", "/partners", "/insights",
    ...articles.map((a) => `/insights/${a.slug}`), "/about", "/contact", "/start-project", "/privacy", "/terms",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8 }));
}
