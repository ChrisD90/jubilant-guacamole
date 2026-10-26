"use client";

import { useId, useState } from "react";

type FlipCardProps = { title: string; description: string };

export function FlipCard({ title, description }: FlipCardProps) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const descriptionId = useId();
  const flipped = pinned || hovered;

  return <article className="skill-tile">
    <h3 className="sr-only">{title}</h3>
    <button className="flip-card" type="button" aria-label={title} aria-expanded={flipped} aria-controls={descriptionId}
      data-flipped={flipped}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onClick={() => { setPinned(!pinned); setHovered(false); }}
      onBlur={() => { setPinned(false); setHovered(false); }}
      onKeyDown={event => { if (event.key === "Escape") { setPinned(false); setHovered(false); } }}>
      <span className="flip-card-inner">
        <span className="flip-face flip-front" aria-hidden="true"><span>{title}</span></span>
        <span id={descriptionId} className="flip-face flip-back" aria-hidden={!flipped}>
          <span className="flip-back-title">{title}</span><span className="flip-description">{description}</span>
        </span>
      </span>
    </button>
  </article>;
}
