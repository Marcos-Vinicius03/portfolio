import { describe, expect, it } from "vitest";
import { getContent, locales, localePath } from "@/content";

/** Descreve a forma de um valor: chaves de objetos e tamanho de listas, sem olhar o texto. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => key !== "locale" && key !== "htmlLang")
        .map(([key, child]) => [key, shape(child)]),
    );
  }
  return typeof value;
}

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectStrings(item, out));
  return out;
}

describe("conteúdo PT e EN", () => {
  it("tem a mesma estrutura nos dois idiomas", () => {
    expect(shape(getContent("en"))).toEqual(shape(getContent("pt")));
  });

  it("não deixa textos vazios", () => {
    for (const locale of locales) {
      const empty = collectStrings(getContent(locale)).filter((text) => text.trim() === "");
      expect(empty, `textos vazios em ${locale}`).toEqual([]);
    }
  });

  it("não deixa marcadores de pendência no texto", () => {
    for (const locale of locales) {
      const pending = collectStrings(getContent(locale)).filter((text) => /\b(TODO|FIXME|lorem)\b/i.test(text));
      expect(pending, `pendências em ${locale}`).toEqual([]);
    }
  });

  it("usa os mesmos ids de seção nos dois idiomas", () => {
    expect(getContent("en").nav.map((item) => item.id)).toEqual(getContent("pt").nav.map((item) => item.id));
  });

  it("mantém um destaque de stack coerente (nenhum grupo vazio)", () => {
    for (const locale of locales) {
      for (const group of getContent(locale).stack.groups) {
        expect(group.items.length, group.title).toBeGreaterThan(0);
      }
    }
  });
});

describe("caminhos de idioma", () => {
  it("coloca o português na raiz e o inglês em /en/", () => {
    expect(localePath("pt")).toBe("/");
    expect(localePath("en")).toBe("/en/");
  });
});
