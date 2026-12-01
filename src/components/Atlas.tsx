import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { GitBranchDeco } from "@/components/Deco";
import { site } from "@/content";
import type { Content } from "@/content/types";

export function Atlas({ content }: { content: Content }) {
  const { atlas } = content;
  return (
    <section className="sec wrap" id="atlas" aria-labelledby="atlas-title">
      <GitBranchDeco />
      <div className="grid sec-head">
        <div className="label">
          <b>B</b> / {atlas.eyebrow}
        </div>
        <h2 id="atlas-title">{atlas.title}</h2>
      </div>

      <div className="grid atlas-intro">
        <div className="atlas-meta" data-reveal>
          <span className="label">{atlas.kind}</span>
          <span className="label">
            <b>{atlas.teamNote}</b>
          </span>
        </div>
        <div className="atlas-body" data-reveal>
          <p className="tagline">{atlas.tagline}</p>
          <p className="summary">{atlas.summary}</p>
          {site.atlasRepo ? (
            <div className="atlas-actions">
              <a className="btn solid" href={site.atlasRepo} target="_blank" rel="noopener noreferrer">
                {atlas.repoLabel} <span className="arr" aria-hidden="true">↗</span>
              </a>
            </div>
          ) : null}
        </div>
      </div>

      <div className="contribs">
        <h3 className="sub-title">{atlas.contributionsTitle}</h3>
        {atlas.contributions.map((item) => (
          <article className="grid contrib" key={item.title} data-reveal>
            <h4>{item.title}</h4>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="arch-block" data-reveal>
        <h3 className="sub-title">{atlas.architectureTitle}</h3>
        <div className="arch">
          <ArchitectureDiagram labels={atlas.diagram} />
        </div>
      </div>

      <div>
        <h3 className="sub-title">{atlas.decisionsTitle}</h3>
        <div className="decisions">
          {atlas.decisions.map((decision, index) => (
            <div className="decision" key={decision.question} data-reveal={index}>
              <h4>{decision.question}</h4>
              <p>{decision.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
