import type { Metadata } from "next";
import { getContent, localePath, site } from "@/content";
import type { Locale } from "@/content/types";

/** Enquanto o site apontar para localhost (sem NEXT_PUBLIC_SITE_URL), os buscadores não devem indexá-lo. */
export const isProductionUrl = !/localhost|127\.0\.0\.1/.test(site.url);

const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

export function buildMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  const other: Locale = locale === "pt" ? "en" : "pt";

  return {
    metadataBase: new URL(site.url),
    title: content.meta.title,
    description: content.meta.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.github }],
    alternates: {
      canonical: localePath(locale),
      languages: {
        "pt-BR": localePath("pt"),
        en: localePath("en"),
        "x-default": localePath("pt"),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: content.meta.title,
      description: content.meta.description,
      url: localePath(locale),
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[other]],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: content.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: ["/og.png"],
    },
    robots: isProductionUrl ? { index: true, follow: true } : { index: false, follow: false },
  };
}

/** Dados estruturados (schema.org/Person) para buscadores e cartões de perfil. */
export function buildPersonJsonLd(locale: Locale): Record<string, unknown> {
  const content = getContent(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: content.hero.roleValue,
    description: content.meta.description,
    url: new URL(localePath(locale), site.url).toString(),
    image: new URL("/marcos.webp", site.url).toString(),
    sameAs: [site.github, site.linkedin].filter(Boolean),
    knowsAbout: ["TypeScript", "NestJS", "Next.js", "React", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    knowsLanguage: locale === "pt" ? "pt-BR" : "en",
  };
}
