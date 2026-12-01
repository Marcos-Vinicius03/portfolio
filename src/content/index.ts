import { en } from "./en";
import { pt } from "./pt";
import type { Content, Locale } from "./types";

export const locales: Locale[] = ["pt", "en"];
export const defaultLocale: Locale = "pt";

const dictionary: Record<Locale, Content> = { pt, en };

export function getContent(locale: Locale): Content {
  return dictionary[locale];
}

/** Caminho público de cada idioma (o português fica na raiz). */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export { atlasStats } from "./atlas-stats";
export { site } from "./site";
export type { Content, Locale } from "./types";
