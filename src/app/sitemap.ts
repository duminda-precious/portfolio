import type { MetadataRoute } from "next";

import { getCaseStudies, SITE_URL } from "@/lib/content";

/** ⚠️ Placeholder domain — replace before launch (matches layout.tsx). */
const BASE_URL = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getCaseStudies();

  /* Only routes that actually exist: listing a missing one would advertise
   * a 404 to crawlers. */
  const staticRoutes = [
    "",
    "/work",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${BASE_URL}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
