"use client";

import { useId, useState } from "react";
import styles from "./flip-card.module.css";

type FlipCardProps = { title: string; description: string; tags?: readonly string[] };

export function FlipCard({ title, description, tags }: FlipCardProps) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const id = useId();
  const flipped = pinned || hovered;

  return (
    <article className={styles.tile} data-flipped={flipped}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) { setPinned(false); setHovered(false); } }}
      onKeyDown={event => { if (event.key === "Escape") { setPinned(false); setHovered(false); } }}>
      <h3 className="sr-only" id={`${id}-title`}>{title}</h3>
      <div className={styles.inner}>
        <button type="button" className={`${styles.face} ${styles.front}`}
          aria-label={`${title}: Beschreibung anzeigen`} aria-expanded={flipped} aria-controls={`${id}-description`}
          tabIndex={flipped ? -1 : 0}
          onClick={() => { setPinned(true); setHovered(false); }}>
          <span>{title}</span>
        </button>
        <div className={`${styles.face} ${styles.back}`} aria-hidden={!flipped} inert={!flipped}>
          <div className={styles.backHeader}>
            <span className={styles.title}>{title}</span>
            <button type="button" className={styles.close} aria-label={`${title}: Beschreibung schließen`}
              onClick={() => { setPinned(false); setHovered(false); }}>×</button>
          </div>
          <div className={styles.description} id={`${id}-description`} role="region"
            aria-labelledby={`${id}-title`} tabIndex={flipped ? 0 : -1}>
            <p>{description}</p>
            {tags && <ul className={styles.tags}>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
          </div>
        </div>
      </div>
    </article>
  );
}
