import { CopyEmail } from "@/components/client/CopyEmail";
import { CodeTagDeco } from "@/components/Deco";
import { site } from "@/content";
import type { Content } from "@/content/types";

/** Mostra o "@" em destaque sem quebrar o e-mail copiável. */
function EmailDisplay({ email }: { email: string }) {
  const [user = "", domain = ""] = email.split("@");
  return (
    <p className="big-mail" id="email-text" data-reveal>
      {user}
      <span>@</span>
      {domain}
    </p>
  );
}

export function Contact({ content }: { content: Content }) {
  const { contact, ui } = content;
  const cv = content.locale === "pt" ? site.cvPt : site.cvEn;

  const links = [
    site.github ? { label: contact.github, href: site.github } : null,
    site.linkedin ? { label: contact.linkedin, href: site.linkedin } : null,
    site.atlasRepo ? { label: contact.atlasRepo, href: site.atlasRepo } : null,
    cv ? { label: contact.cv, href: cv } : null,
  ].filter((link): link is { label: string; href: string } => link !== null);

  return (
    <section className="sec wrap contact" id="contato" aria-labelledby="contato-title">
      <CodeTagDeco />
      <div className="grid sec-head">
        <div className="label">
          <b>E</b> / {contact.eyebrow}
        </div>
        <h2 id="contato-title">{contact.title}</h2>
      </div>
      <div className="grid">
        <p className="contact-lead">{contact.lead}</p>
        {site.email ? <EmailDisplay email={site.email} /> : null}
        <div className="contact-row" data-reveal>
          <div className="copy">
            {site.email ? (
              <>
                <a className="btn" href={`mailto:${site.email}`}>
                  {contact.emailLabel} <span className="arr" aria-hidden="true">→</span>
                </a>
                <CopyEmail
                  email={site.email}
                  label={contact.copyEmail}
                  copiedMessage={ui.copied}
                  failedMessage={ui.copyFailed}
                  targetId="email-text"
                />
              </>
            ) : null}
          </div>
          <ul className="links" aria-label={contact.linksLabel}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
