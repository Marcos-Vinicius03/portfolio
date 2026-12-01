import { ScrollProgress } from "@/components/client/ScrollProgress";
import { SectionNav } from "@/components/client/SectionNav";
import { ThemeToggle } from "@/components/client/ThemeToggle";
import { GridToggle } from "@/components/client/GridToggle";
import { localePath, site } from "@/content";
import type { Content, Locale } from "@/content/types";

export function Header({ content }: { content: Content }) {
  const other: Locale = content.locale === "pt" ? "en" : "pt";
  return (
    <header className="top">
      <div className="wrap grid">
        <a className="mark" href="#conteudo">
          <i aria-hidden="true" />
          {site.name}
        </a>
        <SectionNav items={content.nav} label={content.ui.sectionsLabel} />
        <div className="tools">
          {/* <a> comum: PT e EN são layouts raiz distintos, então a troca sempre recarrega a página. */}
          <a
            className="btn-sq"
            href={localePath(other)}
            hrefLang={other === "pt" ? "pt-BR" : "en"}
            lang={other === "pt" ? "pt-BR" : "en"}
            title={content.ui.otherLanguage.title}
          >
            {content.ui.otherLanguage.label}
          </a>
          <GridToggle label={content.ui.gridButton} title={content.ui.gridTitle} />
          <ThemeToggle label={content.ui.themeButton} title={content.ui.themeLabel} />
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
