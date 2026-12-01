/**
 * Desenhos de fundo sobre o mundo do desenvolvimento. As cores vêm dos tokens do tema
 * (classes .s, .f, .l em motion.css), então acompanham o tema claro e escuro.
 */

interface DecoProps {
  className: string;
  viewBox: string;
  children: React.ReactNode;
}

function Deco({ className, viewBox, children }: DecoProps) {
  return (
    <svg className={`deco ${className}`} viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const CODE_LINES: [number, number][] = [
  [104, 180],
  [128, 260],
  [128, 140],
  [152, 220],
  [128, 90],
  [104, 120],
  [104, 300],
  [104, 70],
  [104, 200],
];

/** Hero: janela de editor com linhas de código e cursor piscando. */
export function EditorDeco() {
  const y = (i: number) => 150 + i * 34;
  return (
    <Deco className="d-hero" viewBox="0 0 600 540">
      <rect className="s" x="30" y="70" width="540" height="400" />
      <path className="s" d="M30 118H570M84 118V470" />
      <rect className="s" x="48" y="88" width="12" height="12" />
      <rect className="s" x="70" y="88" width="12" height="12" />
      <rect className="l" x="92" y="88" width="12" height="12" />
      <rect className="l" x="31" y={y(3) - 13} width="538" height="26" />
      {CODE_LINES.map(([x, w], i) => (
        <g key={i}>
          <rect className="f" x="48" y={y(i) - 4} width="14" height="7" />
          <rect className="f" x={x} y={y(i) - 4} width={w} height="7" />
        </g>
      ))}
      <rect className="l cur" x={152 + 220 + 8} y={y(3) - 9} width="10" height="18" />
      <path className="s" d="M30 500H570M30 520H330" />
    </Deco>
  );
}

/** Sobre: três cilindros de banco de dados empilhados. */
export function DatabaseDeco() {
  return (
    <Deco className="d-about" viewBox="0 0 420 420">
      <defs>
        <pattern id="deco-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle className="f" cx="3" cy="3" r="1.5" />
        </pattern>
      </defs>
      <rect x="0" y="250" width="150" height="170" fill="url(#deco-dots)" />
      {[70, 150, 230].map((y, i) => {
        const body = `M110 ${y} v54 a100 26 0 0 0 200 0 v-54`;
        return (
          <g key={y}>
            {i === 1 ? <path className="l" d={`${body} a100 26 0 0 0 -200 0z`} /> : <path className="s" d={body} />}
            <ellipse className="s" cx="210" cy={y} rx="100" ry="26" />
            <circle className="f" cx="290" cy={y + 42} r="3" />
            <circle className="f" cx="276" cy={y + 42} r="3" />
          </g>
        );
      })}
      <path className="s" d="M210 330V380H380" />
      <circle className="n" cx="380" cy="380" r="8" />
    </Deco>
  );
}

const NODES: [number, number][] = [
  [60, 70],
  [180, 40],
  [290, 110],
  [420, 60],
  [130, 190],
  [250, 230],
  [380, 200],
  [450, 290],
  [60, 280],
];
const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [1, 4],
  [2, 5],
  [4, 5],
  [5, 6],
  [2, 6],
  [6, 7],
  [4, 8],
  [3, 6],
];

/** Stack: grafo de serviços ligados entre si. */
export function ServiceGraphDeco() {
  return (
    <Deco className="d-stack" viewBox="0 0 480 320">
      {EDGES.map(([a, b]) => (
        <path key={`${a}-${b}`} className="s" d={`M${NODES[a]![0]} ${NODES[a]![1]}L${NODES[b]![0]} ${NODES[b]![1]}`} />
      ))}
      {NODES.map(([x, y], i) =>
        i === 2 ? (
          <g key={i}>
            <circle className="l" cx={x} cy={y} r="26" />
            <circle className="n" cx={x} cy={y} r="12" />
          </g>
        ) : (
          <g key={i}>
            <circle className="n" cx={x} cy={y} r="13" />
            <circle className="f" cx={x} cy={y} r="3.5" />
          </g>
        ),
      )}
    </Deco>
  );
}

/** Projeto: gráfico de branches do git com um merge em destaque. */
export function GitBranchDeco() {
  return (
    <Deco className="d-atlas" viewBox="0 0 500 500">
      <path className="s" d="M420 0V500" />
      <path className="s" d="M420 100C420 140 340 130 340 180V320C340 370 420 360 420 410" />
      <path className="s" d="M340 190C340 220 260 210 260 250V270C260 300 340 290 340 320" />
      <circle className="l" cx="340" cy="250" r="20" />
      {[
        [420, 40],
        [420, 100],
        [420, 410],
        [420, 470],
        [340, 180],
        [340, 250],
        [340, 320],
        [260, 260],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="n" cx={x} cy={y} r="10" />
      ))}
      <rect className="f" x="360" y="244" width="46" height="7" />
      <rect className="f" x="440" y="36" width="40" height="7" />
      <rect className="f" x="440" y="466" width="30" height="7" />
    </Deco>
  );
}

/** Práticas: terminal rodando a suíte de testes. */
export function TerminalDeco() {
  return (
    <Deco className="d-practices" viewBox="0 0 380 200">
      <rect className="s" x="1" y="1" width="378" height="198" />
      <path className="s" d="M1 32H379" />
      <rect className="s" x="14" y="11" width="10" height="10" />
      <rect className="s" x="32" y="11" width="10" height="10" />
      <rect className="l" x="50" y="11" width="10" height="10" />
      <rect className="l" x="1" y="112" width="378" height="24" />
      <text className="t" x="16" y="62">
        $ npm run test:e2e
      </text>
      <text className="t" x="16" y="86">
        PASS  admin.e2e-spec.ts
      </text>
      <text className="t" x="16" y="108">
        PASS  status.e2e-spec.ts
      </text>
      <text className="t" x="16" y="130">
        Tests: all passed
      </text>
      <text className="t" x="16" y="166">
        $
      </text>
      <rect className="l cur" x="34" y="152" width="10" height="18" />
    </Deco>
  );
}

/** Contato: o símbolo </> grande, com círculos concêntricos atrás. */
export function CodeTagDeco() {
  return (
    <Deco className="d-contact" viewBox="0 0 600 600">
      <circle className="s" cx="300" cy="300" r="290" />
      <circle className="s" cx="300" cy="300" r="235" />
      <circle className="s spin" cx="300" cy="300" r="265" strokeDasharray="3 9" />
      <path className="th" d="M230 190L110 300L230 410" />
      <path className="th" d="M370 190L490 300L370 410" />
      <path className="thl" d="M330 150L270 450" />
    </Deco>
  );
}
