import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";

export type FolderImage = { src: string; alt: string; title: string; caption: string };
export type ImageTexts = Record<string, { title?: string; caption?: string; alt?: string }>;

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);

function titleFromFileName(file: string) {
  const words = path.parse(file).name.replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Bild";
}

/**
 * Reads all images from public/<folder>/, sorted by file name, with optional texts per file.
 * Falls back to the placeholders while the folder has no images. Runs at build time.
 */
export async function getFolderImages(folder: string, texts: ImageTexts, placeholders: FolderImage[]): Promise<{ items: FolderImage[]; placeholder: boolean }> {
  "use cache";
  const files = (await readdir(path.join(process.cwd(), "public", folder)).catch(() => [] as string[]))
    .filter(file => !file.startsWith(".") && IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "de", { numeric: true }));
  if (files.length === 0) return { items: placeholders, placeholder: true };
  return {
    placeholder: false,
    items: files.map(file => {
      const text = texts[file] ?? {};
      const title = text.title ?? titleFromFileName(file);
      return { src: `/${folder}/${encodeURIComponent(file)}`, title, caption: text.caption ?? "", alt: text.alt ?? title };
    }),
  };
}
