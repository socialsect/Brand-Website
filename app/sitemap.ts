import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/samples", "/process", "/contact"].map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: "monthly", priority: path ? 0.8 : 1 }));
}
