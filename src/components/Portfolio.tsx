import { About } from "@/components/About";
import { Atlas } from "@/components/Atlas";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Practices } from "@/components/Practices";
import { Reveal } from "@/components/client/Reveal";
import { Stack } from "@/components/Stack";
import { Ticker } from "@/components/Ticker";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getContent } from "@/content";
import type { Locale } from "@/content/types";

export function Portfolio({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  return (
    <>
      <a className="skip-link" href="#conteudo">
        {content.ui.skipToContent}
      </a>
      <Header content={content} />
      <main id="conteudo" tabIndex={-1}>
        <Hero content={content} />
        <Ticker />
        <About content={content} />
        <Atlas content={content} />
        <Stack content={content} />
        <Practices content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
      <WhatsAppButton label={content.ui.whatsappLabel} message={content.ui.whatsappMessage} />
      <Reveal />
    </>
  );
}
