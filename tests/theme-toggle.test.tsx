import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { THEME_STORAGE_KEY, ThemeToggle } from "@/components/client/ThemeToggle";

describe("ThemeToggle", () => {
  it("alterna entre claro e escuro e guarda a escolha", () => {
    render(<ThemeToggle label="Tema" title="Alternar tema" />);
    const button = screen.getByRole("button", { name: "Alternar tema" });

    fireEvent.click(button);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    fireEvent.click(button);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("respeita o tema já aplicado na página", () => {
    document.documentElement.setAttribute("data-theme", "dark");
    render(<ThemeToggle label="Tema" title="Alternar tema" />);
    fireEvent.click(screen.getByRole("button", { name: "Alternar tema" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });
});
