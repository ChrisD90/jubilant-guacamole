import { SiteHeader } from "@/components/site-header";
import { FlipCard } from "@/components/ui/flip-card";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <SiteHeader />
      <main id="inhalt">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span />{site.eyebrow}</p>
            <h1 id="hero-title">{site.title.split("\n").map(line => <span key={line}>{line}</span>)}</h1>
            <p className="intro">{site.description}</p>
            <ButtonLink href="#kontakt">Ihr Projekt besprechen <span aria-hidden="true">↗</span></ButtonLink>
            <p className="hero-note">SYSTEMTECHNIK / BILDREGIE / STREAMING</p>
          </div>
          <div className="stage" role="img" aria-label="Abstrakte Bühnengrafik mit leuchtender Videowand">
            <div className="stage-grid" /><div className="beam beam-one" /><div className="beam beam-two" />
            <div className="screen"><span>LIVE<span className="screen-dot">●</span></span><div className="screen-lines" /><small>YOUR VISION.<br />ON SCREEN.</small></div>
            <div className="stage-floor" /><span className="stage-caption">VOM ERSTEN SIGNAL BIS ZUM LETZTEN BILD</span>
          </div>
        </section>
        <section id="faehigkeiten" className="services wrap" aria-labelledby="skills-title">
          <div className="section-heading"><p className="eyebrow">01 / FÄHIGKEITEN</p><h2 id="skills-title">Hinter jedem Bild.<br />Ein durchdachtes System.</h2></div>
          <div className="skills-grid">
            <FlipCard title="Planung, Konzeption & Beratung" description="Welche Technik braucht Ihre Idee? Gemeinsam klären wir Anforderungen, Inhalte und Bedingungen vor Ort. Daraus entwickle ich ein Konzept, in dem Signalwege, Bildflächen und Abläufe zusammenpassen." />
            {site.services.map(service => <FlipCard key={service.title} title={service.title} description={service.description} />)}
            <FlipCard title="Audio & Break-out-Räume" description="Kleine Beschallungssysteme und die technische Betreuung von Break-out-Räumen ergänzen mein Angebot. Für verständliche Sprache und den passenden Ton zu Ihrem Format." />
          </div>
        </section>
        <section id="arbeitsfelder" className="fields wrap" aria-labelledby="fields-title"><div className="section-heading"><p className="eyebrow">02 / ARBEITSFELDER</p><div><h2 id="fields-title">Andere Bühne.<br />Derselbe Anspruch.</h2><p className="section-description">Vom Corporate Event bis zum Kartenturnier: Jedes Format hat eigene Anforderungen. Ich bringe die passende Perspektive mit.</p></div></div><div className="field-grid">{site.fields.map(field => <article className="field-card" key={field.number}><div className="field-top"><span className="service-number">{field.number} /</span><span aria-hidden="true">↗</span></div><h3>{field.title}</h3><p>{field.description}</p><ul className="tags" aria-label="Branchen und Formate">{field.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></article>)}<aside className="field-invitation"><span aria-hidden="true">＋</span><h3>Ihr Format<br />ist dabei?</h3><p>Auch wenn es hier noch nicht steht: Lassen Sie uns über Ihre Idee sprechen.</p><a className="text-link" href="#kontakt">Projekt besprechen ↗</a></aside></div></section>
        <section id="kontakt" className="contact wrap" aria-labelledby="contact-title"><div><p className="eyebrow">03 / KONTAKT</p><h2 id="contact-title">Die nächste Show<br />beginnt mit einer Idee.</h2><p>Sie planen ein Event oder suchen technische Unterstützung? Erzählen Sie mir von Ihrem Vorhaben.</p></div><div className="contact-panel"><span className="service-number">FÜR DAS ERSTE GESPRÄCH</span><ul><li>Was ist geplant?</li><li>Wann und wo findet Ihr Event statt?</li><li>Welche Unterstützung brauchen Sie?</li></ul><p className="draft-note">Kontaktmöglichkeit folgt. Name, E-Mail und Telefonnummer werden noch ergänzt.</p></div></section>
      </main>
      <footer className="wrap"><span>{site.name} / Planung · Video · Audio</span><span>Website-Entwurf · Impressum & Datenschutz folgen.</span></footer>
    </>
  );
}
