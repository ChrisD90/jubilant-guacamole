import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type LegalSection = { heading: string; paragraphs: readonly string[] };
type LegalPageProps = { eyebrow: string; title: string; sections: readonly LegalSection[] };

export function LegalPage({ eyebrow, title, sections }: LegalPageProps) {
  return <>
    <a className="skip-link" href="#inhalt">Zum Inhalt</a>
    <SiteHeader />
    <main id="inhalt" className="legal wrap">
      <Link className="text-link" href="/">← Zur Startseite</Link>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="draft-note">Platzhalter: Dieser Text ist Blindtext und muss vor Veröffentlichung durch den rechtlich geprüften Inhalt ersetzt werden.</p>
      {sections.map(section => <section key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
    </main>
    <SiteFooter />
  </>;
}
