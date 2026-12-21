import type { FolderImage, ImageTexts } from "@/lib/folder-images";

// Optional texts for images in public/hero/, keyed by file name.
// Images without an entry still appear; their title comes from the file name.
export const heroTexts: ImageTexts = {
  // "01-hauptversammlung.jpg": { title: "Hauptversammlung", alt: "LED-Wand hinter dem Rednerpult" },
};

// Shown only while public/hero/ contains no images.
export const placeholderHero: FolderImage[] = [
  { src: "/hero-platzhalter/01-led-wand-buehne.svg", title: "LED-Wand & Bühne", caption: "", alt: "Grafischer Platzhalter: Bühne mit LED-Wand, Rednerpult und Publikum" },
  { src: "/hero-platzhalter/02-bildregie.svg", title: "Bildregie", caption: "", alt: "Grafischer Platzhalter: Multiviewer und Bildmischer in der Regie" },
  { src: "/hero-platzhalter/03-live-stream.svg", title: "Live-Streaming", caption: "", alt: "Grafischer Platzhalter: Kamera vor einem Monitor mit Live-Stream" },
  { src: "/hero-platzhalter/04-kartenturnier.svg", title: "Trading Card Games", caption: "", alt: "Grafischer Platzhalter: Spieltisch von oben mit Spielstand-Einblendung" },
];
