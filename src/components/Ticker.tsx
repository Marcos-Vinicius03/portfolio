import { Fragment } from "react";

const TECHS = [
  "TypeScript",
  "NestJS",
  "Next.js",
  "React",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "BullMQ",
  "Jest",
  "Vitest",
  "Docker",
  "Nginx",
];

function Group() {
  return (
    <div className="ticker-group">
      {TECHS.map((tech) => (
        <Fragment key={tech}>
          <span>{tech}</span>
          <i />
        </Fragment>
      ))}
    </div>
  );
}

/** Faixa decorativa com as tecnologias. A lista completa e acessível está na seção Stack. */
export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <Group />
        <Group />
      </div>
    </div>
  );
}
