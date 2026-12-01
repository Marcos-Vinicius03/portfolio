// Confere se o src/content/site.ts está pronto para publicar.
//   node scripts/check-content.mjs            avisa, mas não falha (usado no `npm run build`)
//   node scripts/check-content.mjs --strict   falha se faltar algo obrigatório (use no deploy)
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const strict = process.argv.includes("--strict");
const { site, requiredFields } = await import(pathToFileURL(path.join(root, "src/content/site.ts")).href);

const problems = [];
const notes = [];

for (const field of requiredFields) {
  if (!String(site[field] ?? "").trim()) problems.push(`Preencha "${field}" em src/content/site.ts`);
}

for (const field of ["github", "linkedin", "atlasRepo", "portfolioRepo"]) {
  const value = String(site[field] ?? "").trim();
  if (!value) continue;
  try {
    new URL(value);
  } catch {
    problems.push(`"${field}" não é uma URL válida: ${value}`);
  }
}

if (site.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email)) {
  problems.push(`"email" não parece um e-mail válido: ${site.email}`);
}

if (site.whatsapp && !/^\d{10,15}$/.test(site.whatsapp)) {
  problems.push(`"whatsapp" deve ter só dígitos, com DDI e DDD: ${site.whatsapp}`);
}
if (!site.whatsapp) notes.push('Opcional: "whatsapp" está vazio e o botão fica oculto.');

if (/localhost|127\.0\.0\.1/.test(site.url)) {
  problems.push("a URL pública ainda é localhost. Na Vercel ela é preenchida sozinha; em outro host defina NEXT_PUBLIC_SITE_URL (veja .env.example)");
}

for (const field of ["cvPt", "cvEn"]) {
  const value = String(site[field] ?? "").trim();
  if (value && !existsSync(path.join(root, "public", value.replace(/^\//, "")))) {
    problems.push(`"${field}" aponta para ${value}, mas o arquivo não existe em public/`);
  }
  if (!value) notes.push(`Opcional: "${field}" (currículo em PDF) está vazio e o botão fica oculto.`);
}

if (!site.portfolioRepo) notes.push('Opcional: "portfolioRepo" está vazio.');

for (const note of notes) console.log(`  · ${note}`);
if (problems.length === 0) {
  console.log("Conteúdo pronto para publicar.");
} else {
  console.log(strict ? "Pendências (bloqueiam o deploy):" : "Pendências antes de publicar:");
  for (const problem of problems) console.log(`  ✗ ${problem}`);
  if (strict) process.exit(1);
}
