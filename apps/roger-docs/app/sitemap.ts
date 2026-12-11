import { baseUrl } from "@/lib/shared";
import { source } from "@/lib/source";
import { MetadataRoute } from "next";

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map((page) => ({
    url: `${baseUrl}${page.url}`,
    changeFrequency: "weekly",
    lastModified: page.data.lastModified,
    priority: page.url == "/" ? 1 : 0.7
  }))
}
