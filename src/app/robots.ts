import type { MetadataRoute } from "next";
import { office } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${office.site}/sitemap.xml`,
  };
}
