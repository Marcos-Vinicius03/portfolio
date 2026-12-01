import { site } from "@/content";
import type { Content } from "@/content/types";

export function Footer({ content }: { content: Content }) {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap grid">
        <div className="label l1">
          © {year} {site.name} ·{" "}
          {site.portfolioRepo ? (
            <a href={site.portfolioRepo} target="_blank" rel="noopener noreferrer">
              {content.ui.footerNote}
            </a>
          ) : (
            content.ui.footerNote
          )}
        </div>
        <div className="label l2">{content.ui.footerHint}</div>
      </div>
    </footer>
  );
}
