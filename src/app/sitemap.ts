import type { MetadataRoute } from "next";
import { hvacServices } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    ...hvacServices.map((s) => `/services/${s.slug}`),
    "/service-areas",
    "/about",
    "/contact",
  ];
  return routes.map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.8 : 0.6,
  }));
}
