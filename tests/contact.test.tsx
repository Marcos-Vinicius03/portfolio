import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/Contact";
import { CopyEmail } from "@/components/client/CopyEmail";
import { getContent, site } from "@/content";

const original = { ...site };

afterEach(() => {
  Object.assign(site, original);
  vi.restoreAllMocks();
});

describe("Contact", () => {
  it("sem e-mail configurado, esconde o e-mail e mantém os perfis", () => {
    Object.assign(site, { email: "", linkedin: "" });
    render(<Contact content={getContent("pt")} />);

    expect(screen.queryByRole("button", { name: /copiar e-mail/i })).toBeNull();
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute("href", site.github);
    expect(screen.queryByRole("link", { name: /linkedin/i })).toBeNull();
  });

  it("com e-mail configurado, mostra o endereço, o link mailto e o botão de copiar", () => {
    Object.assign(site, { email: "marcos@exemplo.dev", linkedin: "https://www.linkedin.com/in/exemplo" });
    render(<Contact content={getContent("pt")} />);

    expect(screen.getByRole("link", { name: /e-mail/i })).toHaveAttribute("href", "mailto:marcos@exemplo.dev");
    expect(screen.getByRole("button", { name: "Copiar e-mail" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/exemplo",
    );
  });

  it("abre links externos sem expor o opener", () => {
    Object.assign(site, { email: "", linkedin: "" });
    render(<Contact content={getContent("en")} />);
    const link = screen.getByRole("link", { name: /github/i });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});

describe("CopyEmail", () => {
  function setup() {
    render(
      <>
        <p id="alvo">marcos@exemplo.dev</p>
        <CopyEmail
          email="marcos@exemplo.dev"
          label="Copiar e-mail"
          copiedMessage="E-mail copiado"
          failedMessage="Texto selecionado"
          targetId="alvo"
        />
      </>,
    );
  }

  it("copia o e-mail e avisa", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    setup();

    fireEvent.click(screen.getByRole("button", { name: "Copiar e-mail" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("E-mail copiado"));
    expect(writeText).toHaveBeenCalledWith("marcos@exemplo.dev");
  });

  it("quando a cópia é recusada, seleciona o texto e avisa", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("negado"));
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    setup();

    fireEvent.click(screen.getByRole("button", { name: "Copiar e-mail" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Texto selecionado"));
    expect(window.getSelection()?.toString()).toBe("marcos@exemplo.dev");
  });
});
