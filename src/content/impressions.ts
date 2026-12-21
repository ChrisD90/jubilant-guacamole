// Optional texts for photos in public/impressionen/, keyed by file name.
// Photos without an entry still appear; their title comes from the file name.
export const impressionTexts: Record<string, { title?: string; caption?: string; alt?: string }> = {
  // "01-buehne.jpg": { title: "Bühne & Live", caption: "Hauptversammlung 2025", alt: "LED-Wand hinter dem Rednerpult" },
};

// Shown only while public/impressionen/ contains no photos.
export const placeholderImpressions = [
  { src: "/impressionen-platzhalter/buehne.svg", alt: "Grafischer Platzhalter für ein Bühnenfoto", title: "Bühne & Live", caption: "Momente, die auf der Bühne entstehen." },
  { src: "/impressionen-platzhalter/regie.svg", alt: "Grafischer Platzhalter für ein Foto aus der Bildregie", title: "Hinter den Kulissen", caption: "Dort, wo Signale und Abläufe zusammenkommen." },
  { src: "/impressionen-platzhalter/stream.svg", alt: "Grafischer Platzhalter für ein Streaming-Setup", title: "Live verbunden", caption: "Von der Veranstaltung bis zum Online-Publikum." },
];

export type Impression = { src: string; alt: string; title: string; caption: string };
