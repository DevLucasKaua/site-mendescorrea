import type { MetadataRoute } from "next";
import { isExternal, office, practiceAreas } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Teses sem página própria apontam para o WhatsApp e ficam de fora
  const routes = [
    ...new Set([
      "",
      "/atuacao",
      "/sobre",
      "/contato",
      "/legal",
      ...practiceAreas.map((a) => a.url).filter((url) => !isExternal(url)),
    ]),
  ];
  return routes.map((route) => ({
    url: `${office.site}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
