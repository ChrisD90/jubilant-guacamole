"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const sections = [
  { id: "faehigkeiten", label: "Fähigkeiten" },
  { id: "arbeitsfelder", label: "Arbeitsfelder" },
  { id: "kontakt", label: "Kontakt ↗" },
];

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const height = header.current?.getBoundingClientRect().height ?? 104;
      document.documentElement.style.setProperty("--header-height", `${height}px`);
      let current = "";
      for (const { id } of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= height + 80) current = id;
      }
      // The final section can be shorter than the viewport.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "kontakt";
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    if (header.current) observer.observe(header.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.documentElement.style.removeProperty("--header-height");
    };
  }, []);

  return <header className="fixed-header" ref={header}><div className="header wrap">
    <a className="brand" href="#" aria-label="Zur Startseite"><span className="brand-mark" aria-hidden="true">▣</span>{site.name}<span className="brand-dot">.</span></a>
    <nav aria-label="Hauptnavigation">{sections.map(section => <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
  </div></header>;
}
