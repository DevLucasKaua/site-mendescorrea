import type { MetadataRoute } from "next";
import { office, practiceAreas } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/atuacao",
    "/sobre",
    "/contato",
    "/legal",
    ...practiceAreas.map((a) => a.url),
  ];
  return routes.map((route) => ({
    url: `${office.site}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
