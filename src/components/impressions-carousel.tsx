"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Impression } from "@/content/impressions";
import styles from "./impressions-carousel.module.css";

export function ImpressionsCarousel({ impressions, placeholder }: { impressions: Impression[]; placeholder: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function goTo(index: number) {
    const element = track.current;
    if (!element) return;
    const target = (index + impressions.length) % impressions.length;
    element.scrollTo({ left: target * element.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <section id="impressionen" className={`wrap ${styles.section}`} aria-labelledby="impressions-title">
    <div className="section-heading"><p className="eyebrow section-label">04 / IMPRESSIONEN</p><div><h2 id="impressions-title">Ein Blick.<br />Mitten ins Geschehen.</h2><p className="section-description">Bühne, Regie und Live-Momente im Bild.</p></div></div>
    <div className={styles.carousel} role="region" aria-roledescription="Karussell" aria-label="Event-Impressionen">
      <div className={styles.track} ref={track} tabIndex={0} aria-label="Bilder – mit Pfeiltasten oder Wischen wechseln"
        onScroll={event => { const el = event.currentTarget; setActive(Math.round(el.scrollLeft / el.clientWidth)); }}
        onKeyDown={event => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); goTo(active + (event.key === "ArrowRight" ? 1 : -1)); }
          if (event.key === "Home" || event.key === "End") { event.preventDefault(); goTo(event.key === "Home" ? 0 : impressions.length - 1); }
        }}>
        {impressions.map((item, index) => <figure className={styles.slide} key={item.src} role="group" aria-roledescription="Bild" aria-label={`${index + 1} von ${impressions.length}: ${item.title}`}>
          <div className={styles.image}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1280px) calc(100vw - 96px), 1184px" /></div>
          <figcaption className={styles.caption}><span>{item.title}</span>{item.caption && <span>{item.caption}</span>}</figcaption>
        </figure>)}
      </div>
      <div className={styles.controls}>
        <div className={styles.arrows}><button type="button" onClick={() => goTo(active - 1)} aria-label="Vorheriges Bild">←</button><button type="button" onClick={() => goTo(active + 1)} aria-label="Nächstes Bild">→</button></div>
        <div className={styles.dots} aria-label="Bildauswahl">{impressions.map((item, index) => <button type="button" key={item.src} aria-label={`Bild ${index + 1}: ${item.title}`} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)}><span /></button>)}</div>
        <span className={styles.counter} aria-live="polite" aria-atomic="true">{String(active + 1).padStart(2, "0")} / {String(impressions.length).padStart(2, "0")}</span>
      </div>
    </div>
    {placeholder && <p className={styles.note}>Grafische Platzhalter – eigene Eventfotos folgen.</p>}
  </section>;
}
