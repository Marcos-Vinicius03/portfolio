"use client";

export const THEME_STORAGE_KEY = "pf-theme";

/** Tema efetivo agora: o escolhido pelo usuário ou o do sistema. */
export function currentTheme(root: HTMLElement = document.documentElement): "light" | "dark" {
  const chosen = root.getAttribute("data-theme");
  if (chosen === "dark" || chosen === "light") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle({ label, title }: { label: string; title: string }) {
  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Armazenamento bloqueado (aba privada): o tema vale só até recarregar.
    }
  }

  return (
    <button type="button" className="btn-sq" onClick={toggle} aria-label={title} title={title}>
      {label}
    </button>
  );
}
