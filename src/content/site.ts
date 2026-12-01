/**
 * Configuração do site. É o único arquivo que você precisa editar para publicar.
 *
 * Campos vazios ("") ficam ocultos no site. `npm run check:content` avisa o que falta
 * e `npm run check:content -- --strict` (usado no deploy) falha enquanto houver pendência obrigatória.
 */
export interface SiteConfig {
  name: string;
  /** URL pública. Vem de NEXT_PUBLIC_SITE_URL (veja .env.example). */
  url: string;
  location: string;
  timezone: string;
  /** OBRIGATÓRIO: e-mail profissional que aparece na seção de contato. */
  email: string;
  /** OBRIGATÓRIO: link completo do seu perfil, ex.: https://www.linkedin.com/in/seu-perfil */
  linkedin: string;
  github: string;
  /** Opcional: só dígitos, com DDI e DDD, ex.: 55 + DDD + número, sem espaços. Vazio esconde o botão. */
  whatsapp: string;
  /** Opcional: caminho do currículo em PDF dentro de /public, ex.: /curriculo-marcos-vinicius.pdf */
  cvPt: string;
  cvEn: string;
  /** Repositório do Atlas. Só preencha se for PÚBLICO; vazio esconde o botão e o link. */
  atlasRepo: string;
  /** Opcional: repositório deste portfólio. */
  portfolioRepo: string;
}

/**
 * Endereço público do site. Ordem de prioridade:
 * 1. NEXT_PUBLIC_SITE_URL (seu domínio próprio, quando tiver);
 * 2. o endereço de produção que a Vercel informa durante o build, mesmo sem domínio próprio;
 * 3. localhost, só para desenvolvimento (o site se marca como noindex).
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site: SiteConfig = {
  name: "Marcos Vinicius",
  url: resolveSiteUrl(),
  location: "Brasil",
  timezone: "America/Sao_Paulo",
  email: "dev.marcosvinicius03@gmail.com",
  linkedin: "https://www.linkedin.com/in/marcos-vin%C3%ADcius-pinto-freitas-b33067400",
  github: "https://github.com/Marcos-Vinicius03",
  whatsapp: "5588981735601",
  cvPt: "/curriculo-marcos-vinicius.pdf",
  cvEn: "",
  // O repositório do Atlas é privado, então não há link. Se ele virar público, preencha aqui.
  atlasRepo: "",
  portfolioRepo: "",
};

/** Campos sem os quais o portfólio não deve ir ao ar. */
export const requiredFields: (keyof SiteConfig)[] = ["email", "linkedin", "github"];
