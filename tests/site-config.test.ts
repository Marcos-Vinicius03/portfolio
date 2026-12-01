import { describe, expect, it } from "vitest";
import { atlasStats, site } from "@/content";
import { requiredFields } from "@/content/site";

describe("configuração do site", () => {
  it("lista só campos que existem em site", () => {
    for (const field of requiredFields) {
      expect(site, field).toHaveProperty(field);
    }
  });

  it("usa URLs válidas nos perfis preenchidos", () => {
    for (const value of [site.github, site.linkedin, site.atlasRepo, site.portfolioRepo]) {
      if (!value) continue;
      expect(() => new URL(value)).not.toThrow();
    }
  });

  it("aponta o GitHub para o perfil do autor", () => {
    expect(site.github).toBe("https://github.com/Marcos-Vinicius03");
  });

  it("não deixa o e-mail com formato inválido quando preenchido", () => {
    if (!site.email) return;
    expect(site.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("usa só dígitos no WhatsApp quando preenchido", () => {
    if (!site.whatsapp) return;
    expect(site.whatsapp).toMatch(/^\d{10,15}$/);
  });
});

describe("números do Atlas", () => {
  it("são coerentes entre si", () => {
    expect(atlasStats.myCommits).toBeGreaterThan(0);
    expect(atlasStats.myCommits).toBeLessThanOrEqual(atlasStats.teamCommits);
    expect(atlasStats.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
