import { baseUrl } from "@/lib/shared";
import { MetadataRoute } from "next";

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`
  }
}
