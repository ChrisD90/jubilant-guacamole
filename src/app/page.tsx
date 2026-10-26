import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";
export default function Home() {
  return <>
    <a className="skip-link" href="#inhalt">Zum Inhalt</a>
    <header className="header wrap">
      <a className="brand" href="#" aria-label="Zur Startseite"><span className="brand-mark" aria-hidden="true">▣</span>{site.name}<span className="brand-dot">.</span></a>
      <nav aria-label="Hauptnavigation"><a href="#leistungen">Leistungen</a><a href="#ablauf">Zusammenarbeit</a><a href="#kontakt">Kontakt ↗</a></nav>
    </header>
    <main id="inhalt">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span />{site.eyebrow}</p><h1 id="hero-title">{site.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1><p className="intro">{site.description}</p><ButtonLink href="#kontakt">Über Ihr Event sprechen <span aria-hidden="true">↗</span></ButtonLink><p className="hero-note">KONZERTE / CORPORATE / LIVE</p></div>
        <div className="stage" role="img" aria-label="Abstrakte Bühnengrafik mit leuchtender Videowand"><div className="stage-grid"/><div className="beam beam-one"/><div className="beam beam-two"/><div className="screen"><span>LIVE<span className="screen-dot">●</span></span><div className="screen-lines"/><small>YOUR VISION.<br/>ON STAGE.</small></div><div className="stage-floor"/><span className="stage-caption">SIGNAL ON — IDEEN WERDEN SICHTBAR</span></div>
      </section>
      <section id="leistungen" className="services wrap"><div className="section-heading"><p className="eyebrow">01 / LEISTUNGEN</p><h2>Die richtige Technik.<br/>Für Ihren Auftritt.</h2></div><div className="service-grid">{site.services.map(service => <article key={service.number}><span className="service-number">{service.number} /</span><h3>{service.title}</h3><p>{service.description}</p></article>)}</div></section>
      <section id="ablauf" className="process wrap"><p className="eyebrow">02 / ZUSAMMENARBEIT</p><h2>Von der Idee<br/>zum Live-Moment.</h2><p>Wir besprechen Anlass, Location und Inhalte. Daraus entsteht ein passendes Konzept für die technische Umsetzung Ihrer Veranstaltung.</p></section>
      <section id="kontakt" className="contact wrap"><p className="eyebrow">03 / KONTAKT</p><h2>Was haben<br/>Sie vor?</h2><p>Für die erste Abstimmung sind Veranstaltungstermin, Ort und eine kurze Beschreibung Ihres Vorhabens hilfreich.</p><div className="draft-note">Kontaktbereich in Vorbereitung. Die Unternehmensdaten und Kontaktmöglichkeiten ergänzen wir im nächsten Schritt.</div></section>
    </main><footer className="wrap"><span>{site.name} / Website-Entwurf</span><span>Impressum & Datenschutz vor Veröffentlichung ergänzen.</span></footer>
  </>;
}
