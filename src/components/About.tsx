import Image from "next/image";
import { DatabaseDeco } from "@/components/Deco";
import { atlasStats, site } from "@/content";
import type { Content } from "@/content/types";

export function About({ content }: { content: Content }) {
  const { about } = content;
  return (
    <section className="sec wrap about" id="sobre" aria-labelledby="sobre-title">
      <DatabaseDeco />
      <div className="grid sec-head">
        <div className="label">
          <b>A</b> / {about.eyebrow}
        </div>
        <h2 id="sobre-title">{about.title}</h2>
      </div>
      <div className="grid">
        <aside className="side">
          <figure className="portrait" data-reveal>
            <Image src="/marcos.webp" alt={about.portraitAlt} width={720} height={885} />
            <figcaption className="label">
              <b>{site.name}</b> · {content.hero.roleValue}
            </figcaption>
          </figure>
          <dl>
            {about.side.map((item) => (
              <div key={item.label}>
                <dt className="label">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="about-main">
          {about.paragraphs.map((text, i) => (
            <p key={i} data-reveal>
              {text}
            </p>
          ))}
        </div>
        <div className="facts">
          <div className="fact" data-reveal="0">
            <b className="num">{atlasStats.myCommits}</b>
            <span className="label">{about.factLabels.mine}</span>
          </div>
          <div className="fact" data-reveal="1">
            <b className="num">{atlasStats.teamCommits}</b>
            <span className="label">{about.factLabels.team}</span>
          </div>
          <div className="fact" data-reveal="2">
            <b className="num">{atlasStats.backendTestFiles}</b>
            <span className="label">{about.factLabels.tests}</span>
          </div>
          <p className="label facts-note">{about.statsNote}</p>
        </div>
      </div>
    </section>
  );
}
