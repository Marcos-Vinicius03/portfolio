import type { Content } from "@/content/types";

/** Diagrama do fluxo de documentos do Atlas, com título e descrição acessíveis. */
export function ArchitectureDiagram({ labels }: { labels: Content["atlas"]["diagram"] }) {
  return (
    <svg viewBox="0 0 960 190" role="img" aria-labelledby="arch-title arch-desc">
      <title id="arch-title">{labels.title}</title>
      <desc id="arch-desc">{labels.description}</desc>
      <defs>
        <marker id="arch-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
          <path className="ah" d="M0 0L8 4L0 8z" />
        </marker>
      </defs>

      <rect x="10" y="20" width="140" height="54" />
      <text x="24" y="44">{labels.user}</text>
      <text className="sub" x="24" y="61">{labels.userSub}</text>

      <rect x="200" y="20" width="150" height="54" />
      <text x="214" y="44">Next.js</text>
      <text className="sub" x="214" y="61">App Router</text>

      <rect className="hot" x="400" y="20" width="170" height="54" />
      <text className="inv" x="414" y="44">API NestJS</text>
      <text className="inv" x="414" y="61" style={{ fontSize: "10.5px" }}>Fastify · JWT · CSRF</text>

      <rect x="620" y="20" width="150" height="54" />
      <text x="634" y="44">PostgreSQL</text>
      <text className="sub" x="634" y="61">Prisma · outbox</text>

      <rect x="810" y="20" width="140" height="54" />
      <text x="824" y="44">Resend</text>
      <text className="sub" x="824" y="61">{labels.mailSub}</text>

      <rect x="400" y="116" width="170" height="54" />
      <text x="414" y="140">Redis · BullMQ</text>
      <text className="sub" x="414" y="157">{labels.queueSub}</text>

      <rect x="620" y="116" width="150" height="54" />
      <text x="634" y="140">Worker</text>
      <text className="sub" x="634" y="157">{labels.workerSub}</text>

      <rect x="810" y="116" width="140" height="54" />
      <text x="824" y="140">Cloudinary</text>
      <text className="sub" x="824" y="157">{labels.storageSub}</text>

      <path d="M150 47H196" markerEnd="url(#arch-arrow)" />
      <path d="M350 47H396" markerEnd="url(#arch-arrow)" />
      <path d="M570 47H616" markerEnd="url(#arch-arrow)" />
      <path d="M770 47H806" markerEnd="url(#arch-arrow)" />
      <path d="M485 74V112" markerEnd="url(#arch-arrow)" />
      <path d="M570 143H616" markerEnd="url(#arch-arrow)" />
      <path d="M695 116V78" markerEnd="url(#arch-arrow)" />
      <path d="M770 143H806" markerEnd="url(#arch-arrow)" />
    </svg>
  );
}
