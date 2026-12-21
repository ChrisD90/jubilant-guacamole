"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const sections = [
  { id: "faehigkeiten", label: "Fähigkeiten" },
  { id: "arbeitsfelder", label: "Arbeitsfelder" },
  { id: "kontakt", label: "Kontakt ↗" },
  { id: "impressionen", label: "Impressionen" },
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
      if (document.getElementById("impressionen") && window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "impressionen";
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
    <Link className="brand" href="/" aria-label={`${site.name} – Zur Startseite`}><Image className="brand-logo" src="/logo_gruen_weiss.png" alt={site.name} width={2172} height={724} sizes="(max-width: 760px) 240px, 270px" priority /></Link>
    <nav aria-label="Hauptnavigation">{sections.map(section => <a key={section.id} href={`/#${section.id}`} aria-current={active === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
  </div></header>;
}
