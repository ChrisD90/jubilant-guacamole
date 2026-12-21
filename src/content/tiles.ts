import arbeitsfelderJson from "./arbeitsfelder.json";
import faehigkeitenJson from "./faehigkeiten.json";

export type Tile = { titel: string; text: string; tags?: string[] };

// Checked at build time, so a typo in the JSON files stops the build with a clear message.
function readTiles(data: unknown, file: string, withTags: boolean): Tile[] {
  if (!Array.isArray(data)) throw new Error(`${file}: Die Datei muss eine Liste [ … ] enthalten.`);
  return data.map((entry, index) => {
    const where = `${file}, Eintrag ${index + 1}`;
    if (typeof entry !== "object" || entry === null) throw new Error(`${where}: Erwartet wird ein Objekt { … }.`);
    const { titel, text, tags } = entry as Record<string, unknown>;
    if (typeof titel !== "string" || !titel.trim()) throw new Error(`${where}: "titel" fehlt oder ist leer.`);
    if (typeof text !== "string" || !text.trim()) throw new Error(`${where}: "text" fehlt oder ist leer.`);
    if (!withTags) return { titel, text };
    if (tags !== undefined && (!Array.isArray(tags) || tags.some(tag => typeof tag !== "string"))) throw new Error(`${where}: "tags" muss eine Liste von Texten sein, z. B. ["LED", "Streaming"].`);
    return { titel, text, tags: (tags as string[] | undefined) ?? [] };
  });
}

/** Kacheln unter „01 / Fähigkeiten“: src/content/faehigkeiten.json */
export const faehigkeiten = readTiles(faehigkeitenJson, "faehigkeiten.json", false);
/** Kacheln unter „02 / Arbeitsfelder“: src/content/arbeitsfelder.json */
export const arbeitsfelder = readTiles(arbeitsfelderJson, "arbeitsfelder.json", true);
