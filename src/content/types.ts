export type Locale = "pt" | "en";

export interface NavItem {
  id: string;
  label: string;
}

export interface Contribution {
  title: string;
  points: string[];
}

export interface Decision {
  question: string;
  answer: string;
}

export interface StackGroup {
  title: string;
  items: { name: string; focus?: boolean }[];
}

export interface Practice {
  title: string;
  text: string;
}

export interface Content {
  locale: Locale;
  htmlLang: string;
  meta: { title: string; description: string; ogAlt: string };
  ui: {
    skipToContent: string;
    sectionsLabel: string;
    themeButton: string;
    themeLabel: string;
    gridButton: string;
    gridTitle: string;
    otherLanguage: { label: string; title: string };
    copied: string;
    copyFailed: string;
    footerNote: string;
    footerHint: string;
    backToTop: string;
    whatsappLabel: string;
    /** Texto que já vem digitado na conversa. */
    whatsappMessage: string;
  };
  nav: NavItem[];
  hero: {
    eyebrow: string;
    role: string;
    index: string;
    roleLabel: string;
    roleValue: string;
    baseLabel: string;
    baseValue: string;
    clockLabel: string;
    statusLabel: string;
    statusValue: string;
    thesisLabel: string;
    thesisBefore: string;
    thesisHighlight: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaCv: string;
  };
  about: {
    eyebrow: string;
    title: string;
    side: { label: string; value: string }[];
    paragraphs: string[];
    factLabels: { mine: string; team: string; tests: string };
    statsNote: string;
    portraitAlt: string;
  };
  atlas: {
    eyebrow: string;
    title: string;
    tagline: string;
    kind: string;
    teamNote: string;
    summary: string;
    contributionsTitle: string;
    contributions: Contribution[];
    architectureTitle: string;
    diagram: {
      title: string;
      description: string;
      user: string;
      userSub: string;
      queueSub: string;
      workerSub: string;
      storageSub: string;
      mailSub: string;
    };
    decisionsTitle: string;
    decisions: Decision[];
    repoLabel: string;
  };
  stack: {
    eyebrow: string;
    title: string;
    caption: string;
    groups: StackGroup[];
    legendFocus: string;
    legendUsed: string;
  };
  practices: {
    eyebrow: string;
    title: string;
    items: Practice[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    copyEmail: string;
    emailLabel: string;
    linksLabel: string;
    github: string;
    linkedin: string;
    atlasRepo: string;
    cv: string;
  };
}
