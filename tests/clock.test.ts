import { describe, expect, it } from "vitest";
import { formatClock } from "@/components/client/Clock";

describe("formatClock", () => {
  it("converte para o fuso de Brasília (UTC−3)", () => {
    const date = new Date("2026-01-15T15:30:45Z");
    expect(formatClock(date, "America/Sao_Paulo")).toBe("12:30:45");
  });

  it("não quebra com um fuso inválido", () => {
    const date = new Date("2026-01-15T15:30:45Z");
    expect(() => formatClock(date, "Nao/Existe")).not.toThrow();
  });
});
