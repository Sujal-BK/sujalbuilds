import type { MetadataRoute } from "next";
import { projects } from "./portfolio";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [siteUrl, ...projects.map(({ slug }) => `${siteUrl}/projects/${slug}`)].map((url) => ({ url }));
}
