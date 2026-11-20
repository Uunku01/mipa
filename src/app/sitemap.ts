import type { MetadataRoute } from "next";
import { allRoutes } from "@/content/pages";
import { SECTIONS } from "@/content/sections";
import { SITE_URL } from "@/lib/siteUrl";

// /sitemap.xml: every page, so search engines replace the old Tilda pages they still list
export default function sitemap(): MetadataRoute.Sitemap {
  const parks = new Set(["/mnhuinpark", "/mnlightindustrialpark", "/mnuih64togtool", "/mnamatautp"]);
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    ...SECTIONS.map((s) => ({
      url: `${SITE_URL}${s.route}`,
      changeFrequency: (s.route === "/news" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: 0.9,
    })),
    ...allRoutes().map((route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: "monthly" as const,
      priority: parks.has(route) ? 0.8 : 0.6,
    })),
  ];
}
