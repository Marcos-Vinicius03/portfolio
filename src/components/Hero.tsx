import { Clock } from "@/components/client/Clock";
import { EditorDeco } from "@/components/Deco";
import { site } from "@/content";
import type { Content } from "@/content/types";

export function Hero({ content }: { content: Content }) {
  const { hero } = content;
  const cv = content.locale === "pt" ? site.cvPt : site.cvEn;
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <EditorDeco />
        <div className="grid hero-meta">
          <div className="label">{hero.eyebrow}</div>
          <div className="label">{hero.role}</div>
          <div className="label">{hero.index}</div>
        </div>
        <h1 className="name" id="hero-title">
          <span className="ln">
            <span className="w">Marcos</span>
          </span>
          <span className="ln">
            <span className="w">
              Vinicius<span className="dot" aria-hidden="true">.</span>
            </span>
          </span>
        </h1>
        <div className="grid hero-row">
          <div>
            <span className="label">{hero.roleLabel}</span>
            <strong>{hero.roleValue}</strong>
          </div>
          <div>
            <span className="label">{hero.baseLabel}</span>
            <strong>{hero.baseValue}</strong>
          </div>
          <div>
            <span className="label">{hero.clockLabel}</span>
            <Clock timeZone={site.timezone} />
          </div>
          <div>
            <span className="label">{hero.statusLabel}</span>
            <strong className="status">
              <i aria-hidden="true" />
              {hero.statusValue}
            </strong>
          </div>
        </div>
      </section>

      <section className="thesis wrap" aria-label={hero.thesisLabel}>
        <div className="grid">
          <div className="label">{hero.thesisLabel}</div>
          <p>
            {hero.thesisBefore}
            <em>{hero.thesisHighlight}</em>
          </p>
          <div className="cta">
            <a className="btn solid" href="#atlas">
              {hero.ctaPrimary} <span className="arr" aria-hidden="true">↓</span>
            </a>
            <a className="btn" href="#contato">
              {hero.ctaSecondary} <span className="arr" aria-hidden="true">→</span>
            </a>
            {cv ? (
              <a className="btn" href={cv} download>
                {hero.ctaCv} <span className="arr" aria-hidden="true">↓</span>
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
