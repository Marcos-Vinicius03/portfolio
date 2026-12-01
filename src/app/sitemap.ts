import type { MetadataRoute } from "next";
import { localePath, site } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  const languages = { "pt-BR": url(localePath("pt")), en: url(localePath("en")) };
  return [
    { url: url(localePath("pt")), changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: url(localePath("en")), changeFrequency: "monthly", priority: 0.8, alternates: { languages } },
  ];
}
