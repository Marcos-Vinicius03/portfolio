import { fontVariables } from "@/lib/fonts";
import { buildPersonJsonLd } from "@/lib/metadata";
import { getContent } from "@/content";
import type { Locale } from "@/content/types";
import "@/styles/base.css";
import "@/styles/chrome.css";
import "@/styles/sections.css";
import "@/styles/motion.css";

/** Aplica o tema salvo antes da primeira pintura, para a página não piscar entre claro e escuro. */
const THEME_BOOT = `try{var t=localStorage.getItem("pf-theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export function SiteDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const content = getContent(locale);
  // "<" é escapado para o JSON nunca fechar a tag <script> por engano.
  const jsonLd = JSON.stringify(buildPersonJsonLd(locale)).replace(/</g, "\\u003c");

  return (
    <html lang={content.htmlLang} className={fontVariables} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {children}
      </body>
    </html>
  );
}
