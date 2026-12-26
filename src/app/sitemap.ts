import type { MetadataRoute } from "next";
import { BRAND } from "@/data/productData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/formula", "/shop", "/verify"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BRAND.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
