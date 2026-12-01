import type { Content } from "./types";

export const pt: Content = {
  locale: "pt",
  htmlLang: "pt-BR",
  meta: {
    title: "Marcos Vinicius | Desenvolvedor full-stack",
    description:
      "Desenvolvedor full-stack em início de carreira. Backend com NestJS, PostgreSQL e filas; interfaces com Next.js. Veja o Atlas, projeto feito em equipe.",
    ogAlt: "Marcos Vinicius, desenvolvedor full-stack",
  },
  ui: {
    skipToContent: "Pular para o conteúdo",
    sectionsLabel: "Seções",
    themeButton: "Tema",
    themeLabel: "Alternar tema claro e escuro",
    gridButton: "Grid",
    gridTitle: "Mostrar grid (tecla G)",
    otherLanguage: { label: "EN", title: "Read this page in English" },
    copied: "E-mail copiado",
    copyFailed: "Texto selecionado. Use Ctrl+C.",
    footerNote: "Feito com Next.js e TypeScript",
    footerHint: "Grid de 12 colunas · Pressione G para ver",
    backToTop: "Voltar ao topo",
    whatsappLabel: "Conversar comigo no WhatsApp",
    whatsappMessage: "Olá, Vinícius! Vi seu portfólio e gostaria de conversar com você.",
  },
  nav: [
    { id: "sobre", label: "Sobre" },
    { id: "atlas", label: "Projeto" },
    { id: "stack", label: "Stack" },
    { id: "praticas", label: "Práticas" },
    { id: "contato", label: "Contato" },
  ],
  hero: {
    eyebrow: "Portfólio 2026",
    role: "Desenvolvedor full-stack · Backend com NestJS, interface com Next.js",
    index: "Índice A–E",
    roleLabel: "Função",
    roleValue: "Desenvolvedor full-stack",
    baseLabel: "Base",
    baseValue: "Brasil · UTC−3",
    clockLabel: "Hora local",
    statusLabel: "Status",
    statusValue: "Buscando a primeira vaga",
    thesisLabel: "Em uma frase",
    thesisBefore:
      "Desenvolvo APIs e interfaces com TypeScript. No Atlas, uma plataforma real feita em equipe, cuidei da autenticação, do processamento de documentos e da revisão de cadastros, ",
    thesisHighlight: "com testes em cada entrega.",
    ctaPrimary: "Ver o Atlas",
    ctaSecondary: "Falar comigo",
    ctaCv: "Baixar currículo",
  },
  about: {
    eyebrow: "Sobre",
    title: "Sobre",
    side: [
      { label: "Foco", value: "Backend seguro, filas e processamento assíncrono, interfaces em React" },
      { label: "Idiomas", value: "Português (nativo)" },
      { label: "Procuro", value: "Primeira vaga como desenvolvedor" },
    ],
    paragraphs: [
      "Sou desenvolvedor full-stack em início de carreira, com foco em backend. Aprendi construindo o Atlas, uma plataforma real feita em equipe com Next.js, NestJS e PostgreSQL.",
      "Minha parte foi o núcleo do backend: login seguro e permissões por perfil, cadastro de empresas com consulta de CNPJ, alertas por e-mail, leitura assíncrona de documentos com OCR e a revisão administrativa dos cadastros.",
      "Trabalho com commits pequenos e descritos (feat, test, fix, docs), testes junto de cada funcionalidade e documentação de cada épico, para que outra pessoa consiga continuar o trabalho sem me perguntar nada.",
    ],
    factLabels: {
      mine: "commits meus no Atlas",
      team: "commits no projeto, feito em equipe",
      tests: "arquivos de teste no backend do projeto",
    },
    statsNote: "Números do repositório em 03/11/2026.",
    portraitAlt: "Retrato de Marcos Vinicius, de camiseta preta com detalhes em lime",
  },
  atlas: {
    eyebrow: "Projeto em destaque",
    title: "Atlas",
    tagline: "Plataforma que mede quanto as prefeituras do Ceará pagam a micro e pequenas empresas.",
    kind: "Projeto em equipe · Ago–Nov 2026 · Meu foco: backend",
    teamNote: "O Atlas foi feito por uma equipe. Abaixo está o que eu construí.",
    summary:
      "Empresas se cadastram e enviam documentos, a equipe administrativa revisa cada cadastro e gestores públicos analisam os gastos em painéis. O sistema tem API em NestJS, interface em Next.js, banco PostgreSQL e um serviço de dados em Python que lê as despesas do TCE-CE.",
    contributionsTitle: "O que eu construí",
    contributions: [
      {
        title: "Autenticação e segurança",
        points: [
          "Senhas com Argon2id, token de acesso JWT e rotação de refresh token",
          "Sessões que podem ser revogadas no logout",
          "Autorização por perfil e por dono do recurso, proteção CSRF e limite de tentativas no login",
          "Headers de segurança (Helmet) e CORS com lista de origens permitidas",
        ],
      },
      {
        title: "Cadastro de empresas",
        points: [
          "Validação de CNPJ e consulta à API OpenCNPJ com tratamento de falhas",
          "Resposta 409 para CNPJ duplicado",
          "Sessão limitada durante o cadastro e confirmação do rascunho com registro de auditoria",
        ],
      },
      {
        title: "Documentos com processamento assíncrono",
        points: [
          "O upload responde 202 e a leitura com OCR roda em um worker separado (BullMQ e Redis)",
          "Outbox transacional e ids de job idempotentes",
          "Concorrência limitada, desligamento gracioso e monitoramento estruturado",
          "Endpoint de status e script de diagnóstico de falhas",
        ],
      },
      {
        title: "Revisão administrativa de cadastros",
        points: [
          "O admin aprova, pede correção ou rejeita com motivo, seguindo uma máquina de estados",
          "Decisão atômica: estado, decisão, auditoria e notificação gravados na mesma transação",
          "Sem decisão duplicada: quem perde a corrida recebe 409 e aprovar de novo é idempotente",
          "URL assinada de 120 segundos para abrir documentos, com acesso auditado",
        ],
      },
      {
        title: "Alertas por e-mail",
        points: [
          "Preferências e seguimento de oportunidades por empresa",
          "Regras de prazo e fonte de licitações do PNCP",
          "Envio de e-mail pelo Resend, com template testado",
        ],
      },
    ],
    architectureTitle: "Como o upload de documentos funciona",
    diagram: {
      title: "Fluxo de processamento de documentos",
      description:
        "O navegador envia o arquivo para o Next.js, que chama a API NestJS. A API grava no PostgreSQL, guarda o arquivo no Cloudinary e enfileira um job no Redis. O worker lê a fila, executa o OCR e grava o resultado no PostgreSQL. A API envia e-mails pelo Resend.",
      user: "Navegador",
      userSub: "empresa · admin",
      queueSub: "fila de documentos",
      workerSub: "OCR · PDF",
      storageSub: "arquivos",
      mailSub: "e-mails",
    },
    decisionsTitle: "Decisões de engenharia",
    decisions: [
      {
        question: "Por que um worker separado?",
        answer:
          "O OCR é pesado. Com um processo à parte, o upload termina rápido (202) e a API não trava quando chegam muitos documentos.",
      },
      {
        question: "Por que um outbox?",
        answer:
          "O job só entra na fila depois do commit no banco. Se o Redis estiver fora do ar, um relay reenfileira o que ficou pendente. Nada se perde.",
      },
      {
        question: "Por que decisão atômica?",
        answer:
          "Mudar o estado, registrar a decisão, auditar e notificar acontecem juntos ou não acontecem. Serviços externos rodam depois do commit.",
      },
    ],
    repoLabel: "Ver repositório",
  },
  stack: {
    eyebrow: "Ferramentas",
    title: "Stack",
    caption: "Ferramentas do Atlas e deste site. Em destaque, onde concentro meu trabalho.",
    groups: [
      {
        title: "Backend",
        items: [
          { name: "NestJS", focus: true },
          { name: "TypeScript", focus: true },
          { name: "Node.js", focus: true },
          { name: "Fastify" },
          { name: "REST" },
          { name: "Swagger / OpenAPI" },
          { name: "class-validator" },
          { name: "Pino" },
        ],
      },
      {
        title: "Frontend",
        items: [
          { name: "React", focus: true },
          { name: "Next.js", focus: true },
          { name: "TypeScript", focus: true },
          { name: "JavaScript", focus: true },
          { name: "HTML", focus: true },
          { name: "CSS", focus: true },
          { name: "Tailwind CSS" },
          { name: "CSS Modules" },
          { name: "TanStack Query" },
          { name: "Zustand" },
          { name: "React Hook Form" },
          { name: "Zod" },
        ],
      },
      {
        title: "Dados e filas",
        items: [
          { name: "PostgreSQL", focus: true },
          { name: "Prisma", focus: true },
          { name: "Redis", focus: true },
          { name: "BullMQ", focus: true },
          { name: "Migrações" },
        ],
      },
      {
        title: "Segurança",
        items: [
          { name: "Argon2id", focus: true },
          { name: "JWT", focus: true },
          { name: "CSRF" },
          { name: "Helmet" },
          { name: "Rate limiting" },
        ],
      },
      {
        title: "Testes",
        items: [
          { name: "Jest", focus: true },
          { name: "Vitest", focus: true },
          { name: "Supertest" },
          { name: "Testing Library" },
          { name: "Playwright" },
          { name: "PostgreSQL real nos testes" },
        ],
      },
      {
        title: "Infra e serviços",
        items: [
          { name: "Git", focus: true },
          { name: "GitHub Actions" },
          { name: "ESLint" },
          { name: "Docker" },
          { name: "Nginx" },
          { name: "systemd" },
          { name: "Cloudinary" },
          { name: "Resend" },
        ],
      },
    ],
    legendFocus: "Stack Principal",
    legendUsed: "Stack Adicional",
  },
  practices: {
    eyebrow: "Como trabalho",
    title: "Práticas",
    items: [
      {
        title: "Commits por intenção",
        text: "Cada mudança vira um commit pequeno com prefixo (feat, test, fix, docs). O histórico se lê como um changelog.",
      },
      {
        title: "Teste junto da funcionalidade",
        text: "Cada entrega vem com testes. No processamento de documentos, cobri desde regras de unidade até persistência em PostgreSQL real e um smoke test com pdf.js, canvas e sharp.",
      },
      {
        title: "Documentação por épico",
        text: "Os épicos de processamento de documentos e de revisão administrativa têm documento próprio, com fluxo de estados, rotas e garantias.",
      },
      {
        title: "Revisão e integração contínua",
        text: "O projeto usa modelo de pull request e GitHub Actions. Os testes de infraestrutura também rodam na CI.",
      },
    ],
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar",
    lead: "Estou buscando minha primeira vaga como desenvolvedor. Respondo por e-mail e pelo LinkedIn.",
    copyEmail: "Copiar e-mail",
    emailLabel: "E-mail",
    linksLabel: "Perfis",
    github: "GitHub",
    linkedin: "LinkedIn",
    atlasRepo: "Repositório do Atlas",
    cv: "Currículo (PDF)",
  },
};
