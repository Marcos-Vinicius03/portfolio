import { TerminalDeco } from "@/components/Deco";
import type { Content } from "@/content/types";

export function Practices({ content }: { content: Content }) {
  const { practices } = content;
  return (
    <section className="sec wrap" id="praticas" aria-labelledby="praticas-title">
      <TerminalDeco />
      <div className="grid sec-head">
        <div className="label">
          <b>D</b> / {practices.eyebrow}
        </div>
        <h2 id="praticas-title">{practices.title}</h2>
      </div>
      <div className="practices">
        {practices.items.map((item, index) => (
          <div className="practice" key={item.title} data-reveal={index}>
            <i aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
