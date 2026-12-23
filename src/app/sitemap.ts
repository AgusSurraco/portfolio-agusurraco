import type { MetadataRoute } from "next";
import { featuredProjects } from "@/content/projects";
import { SITE_URL } from "@/lib/seo";

/** Lista de páginas para Google. Los casos publicados ("live") se suman solos. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...featuredProjects.filter((p) => p.status === "live").map((p) => ({ url: `${SITE_URL}/proyectos/${p.slug}` }))];
}
