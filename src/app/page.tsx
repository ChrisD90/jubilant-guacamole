import { ContactDialog } from "@/components/contact-dialog";
import { HeroImages } from "@/components/hero-section-images";
import { ImpressionsSection } from "@/components/impressions-section";
import { SiteFooter } from "@/components/site-footer";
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
            <ButtonLink href="#kontakt" data-contact-open>Ihr Projekt besprechen <span aria-hidden="true">↗</span></ButtonLink>
            <p className="hero-note">SYSTEMTECHNIK / BILDREGIE / STREAMING</p>
          </div>
          <HeroImages />
        </section>
        <section id="faehigkeiten" className="services wrap" aria-labelledby="skills-title">
          <div className="section-heading"><p className="eyebrow" id="skills-title">01 / FÄHIGKEITEN</p></div>
          <div className="tile-grid">
            <FlipCard title="Planung, Konzeption & Beratung" description="Welche Technik braucht Ihre Idee? Gemeinsam klären wir Anforderungen, Inhalte und Bedingungen vor Ort. Daraus entwickle ich ein Konzept, in dem Signalwege, Bildflächen und Abläufe zusammenpassen." />
            {site.services.map(service => <FlipCard key={service.title} title={service.title} description={service.description} />)}
            <FlipCard title="Audio & Break-out-Räume" description="Kleine Beschallungssysteme und die technische Betreuung von Break-out-Räumen ergänzen mein Angebot. Für verständliche Sprache und den passenden Ton zu Ihrem Format." />
          </div>
        </section>
        <section id="arbeitsfelder" className="fields wrap" aria-labelledby="fields-title"><div className="section-heading"><p className="eyebrow" id="fields-title">02 / ARBEITSFELDER</p></div><div className="tile-grid">{site.fields.map(field => <FlipCard key={field.number} title={field.title} description={field.description} tags={field.tags} />)}</div><p className="fields-invitation">Ihr Format ist noch nicht dabei? <a className="text-link" href="#kontakt">Lassen Sie uns über Ihre Idee sprechen ↗</a></p></section>
        <section id="kontakt" className="contact wrap" aria-labelledby="contact-title"><div><p className="eyebrow">03 / KONTAKT</p><h2 id="contact-title">Die nächste Show<br />beginnt mit einer Idee.</h2><p>Sie planen ein Event oder suchen technische Unterstützung? Erzählen Sie mir von Ihrem Vorhaben.</p></div><div className="contact-panel"><span className="service-number">FÜR DAS ERSTE GESPRÄCH</span><ul><li>Was ist geplant?</li><li>Wann und wo findet Ihr Event statt?</li><li>Welche Unterstützung brauchen Sie?</li></ul><ButtonLink href="#kontakt" data-contact-open>Anfrage stellen <span aria-hidden="true">↗</span></ButtonLink></div></section>
        <ImpressionsSection />
      </main>
      <SiteFooter />
      <ContactDialog />
    </>
  );
}
