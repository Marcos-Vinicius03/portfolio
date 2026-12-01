import { describe, expect, it } from "vitest";
import { site } from "@/content";
import { buildMetadata, buildPersonJsonLd, isProductionUrl } from "@/lib/metadata";

describe("metadata", () => {
  it("define canonical e alternativas de idioma", () => {
    const meta = buildMetadata("pt");
    expect(meta.alternates?.canonical).toBe("/");
    expect(meta.alternates?.languages).toMatchObject({ "pt-BR": "/", en: "/en/", "x-default": "/" });
    expect(buildMetadata("en").alternates?.canonical).toBe("/en/");
  });

  it("usa a imagem de compartilhamento com o tamanho recomendado", () => {
    const images = buildMetadata("pt").openGraph?.images;
    expect(images).toEqual([expect.objectContaining({ url: "/og.png", width: 1200, height: 630 })]);
  });

  it("mantém título e descrição em tamanho útil para buscadores", () => {
    for (const locale of ["pt", "en"] as const) {
      const meta = buildMetadata(locale);
      expect(String(meta.title).length).toBeLessThanOrEqual(60);
      expect(String(meta.description).length).toBeLessThanOrEqual(160);
    }
  });

  it("bloqueia indexação enquanto a URL pública não está definida", () => {
    const robots = buildMetadata("pt").robots;
    expect(robots).toMatchObject({ index: isProductionUrl });
  });
});

describe("dados estruturados", () => {
  it("descrevem a pessoa e ignoram perfis vazios", () => {
    const data = buildPersonJsonLd("pt") as { sameAs: string[]; name: string; "@type": string };
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe(site.name);
    expect(data.sameAs).not.toContain("");
    expect(data.sameAs).toContain(site.github);
  });
});
