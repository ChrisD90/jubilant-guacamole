"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { FolderImage } from "@/lib/folder-images";
import styles from "./hero-carousel.module.css";

const INTERVAL_MS = 6000;

export function HeroCarousel({ images }: { images: FolderImage[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = images.length;
  const running = count > 1 && !paused && !interacting && !reducedMotion;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    const frame = requestAnimationFrame(update);
    query.addEventListener("change", update);
    return () => { cancelAnimationFrame(frame); query.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => { if (!document.hidden) setActive(index => (index + 1) % count); }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [running, count]);

  const go = (index: number) => setActive((index + count) % count);

  return <div className={styles.carousel} role="region" aria-roledescription="Karussell" aria-label="Einblicke in Eventtechnik"
    onPointerEnter={() => setInteracting(true)} onPointerLeave={() => setInteracting(false)}
    onFocus={() => setInteracting(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}
    onKeyDown={event => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(active + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(active - 1); }
    }}>
    {images.map((image, index) => <div key={image.src} className={styles.slide} data-active={index === active}
      role="group" aria-roledescription="Bild" aria-label={`${index + 1} von ${count}: ${image.title}`} aria-hidden={index !== active}>
      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) calc(100vw - 48px), 600px" preload={index === 0} />
    </div>)}
    <div className={styles.overlay}>
      <div className={styles.text}>
        <span className={styles.title} aria-live={running ? "off" : "polite"}>{images[active]?.title}</span>
        <span className={styles.caption}>VOM ERSTEN SIGNAL BIS ZUM LETZTEN BILD</span>
      </div>
      {count > 1 && <div className={styles.controls}>
        <div className={styles.dots}>{images.map((image, index) => <button key={image.src} type="button" aria-label={`Bild ${index + 1}: ${image.title}`} aria-current={index === active ? "true" : undefined} onClick={() => go(index)}><span /></button>)}</div>
        {!reducedMotion && <button type="button" className={styles.pause} onClick={() => setPaused(value => !value)} aria-label={paused ? "Automatischen Bildwechsel starten" : "Automatischen Bildwechsel anhalten"}>{paused ? "▶" : "❚❚"}</button>}
      </div>}
    </div>
  </div>;
}
