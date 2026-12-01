# Portfólio de Marcos Vinicius

<p align="center">
  <img src="./public/og.png" alt="Logo do projeto" width="800"/>
</p>

Portfólio de desenvolvedor full-stack, em português e inglês, feito com **Next.js 16, React 19 e TypeScript**.
É um site 100% estático (`output: "export"`): o build gera a pasta `out/`, que roda em qualquer hospedagem.

O projeto em destaque é o **Atlas**, plataforma feita em equipe. Todo número e afirmação do site foi conferido no
repositório do Atlas (commits, documentação e dependências). Nada é inventado.

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere o conteúdo e gera o site estático em `out/` |
| `npm run preview` | Serve `out/` localmente |
| `npm run lint` | ESLint (config oficial do Next) |
| `npm run typecheck` | TypeScript em modo estrito |
| `npm test` | Vitest (conteúdo, componentes, SEO) |
| `npm run check:content -- --strict` | Falha se faltar algo obrigatório para publicar |
| `npm run assets:build` | Gera o retrato otimizado e a imagem de compartilhamento |

## Onde editar

```
src/content/site.ts          contatos e links (único arquivo obrigatório)
src/content/pt.ts · en.ts    todos os textos; o TypeScript e os testes garantem que os dois idiomas batem
src/content/atlas-stats.ts   números do repositório do Atlas
src/components/              seções (servidor) e src/components/client/ (só o que tem interação)
src/styles/                  tokens, layout, seções e animações
assets/source/marcos.webp    foto original; `npm run assets:build` gera public/marcos.webp e public/og.png
```

## Decisões técnicas

- **Export estático**: sem servidor, rápido e barato de hospedar. Não há formulário com back-end; o contato é por e-mail e links.
- **Dois idiomas como dois layouts raiz** (`app/(pt)` e `app/(en)/en`): cada página já sai com `<html lang>` correto,
  sem JavaScript no cliente para i18n. O tipo `Content` obriga PT e EN a terem a mesma estrutura.
- **Componentes de cliente só onde há interação**: tema, grade, relógio, copiar e-mail, menu ativo e revelação ao rolar.
  O resto é renderizado no build.
- **Tema sem piscar**: um script mínimo aplica o tema salvo antes da primeira pintura; sem JS, vale a preferência do sistema.
- **Acessibilidade**: link "pular para o conteúdo", landmarks, foco visível, diagrama com título e descrição,
  e `prefers-reduced-motion` desliga todas as animações. Sem JavaScript nada fica escondido.
- **SEO**: metadata por idioma, `canonical` e `hreflang`, Open Graph (`public/og.png`), `sitemap.xml`, `robots.txt`
  e dados estruturados `Person`. Enquanto a URL for localhost, o site pede `noindex`.
- **Design neo-swiss**: grade de 12 colunas (tecla **G** mostra a grade), paleta `#101010` / `#FFFFFF` / `#C8FF00`
  e desenhos de fundo em SVG que usam os tokens do tema.

## Publicar

**Vercel (mais simples):** importe o repositório. O `vercel.json` já faz o deploy falhar se faltar conteúdo obrigatório.
Sem domínio próprio não precisa definir nada: a Vercel informa o endereço de produção durante o build
(`VERCEL_PROJECT_PRODUCTION_URL`). Com domínio próprio, defina `NEXT_PUBLIC_SITE_URL`. O Next detecta o export estático sozinho.

**GitHub Pages:** funciona com o `out/`. Se o repositório não se chamar `seu-usuario.github.io`, o site fica em um
subcaminho e é preciso configurar `basePath` no `next.config.ts`.

## CI

`.github/workflows/ci.yml` roda lint, typecheck, testes e build a cada push e pull request.
