import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.noasteroids.space";
  return [
    { path: "", lastModified: "2026-11-30", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/hidden-achievements", lastModified: "2026-11-30", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/achievements/second-wind", lastModified: "2026-11-30", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/guides/lance-vs-slicer", lastModified: "2026-11-30", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/about", lastModified: "2026-11-28", changeFrequency: "yearly" as const, priority: 0.4 },
    { path: "/privacy", lastModified: "2026-11-28", changeFrequency: "yearly" as const, priority: 0.4 },
    { path: "/disclaimer", lastModified: "2026-11-28", changeFrequency: "yearly" as const, priority: 0.4 },
  ].map(({ path, ...entry }) => ({ url: `${baseUrl}${path}`, ...entry }));
}
