import { ServiceGraphDeco } from "@/components/Deco";
import type { Content } from "@/content/types";

export function Stack({ content }: { content: Content }) {
  const { stack } = content;
  return (
    <section className="sec wrap" id="stack" aria-labelledby="stack-title">
      <ServiceGraphDeco />
      <div className="grid sec-head">
        <div className="label">
          <b>C</b> / {stack.eyebrow}
        </div>
        <h2 id="stack-title">{stack.title}</h2>
      </div>
      <p className="label stack-caption">{stack.caption}</p>
      <dl className="stack-list" data-reveal>
        {stack.groups.map((group) => (
          <div className="grid stack-row" key={group.title}>
            <dt>{group.title}</dt>
            <dd>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item.name} className={item.focus ? "chip core" : "chip"}>
                    {item.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <div className="legend label">
        <span>
          <i className="f" aria-hidden="true" />
          {stack.legendFocus}
        </span>
        <span>
          <i aria-hidden="true" />
          {stack.legendUsed}
        </span>
      </div>
    </section>
  );
}
