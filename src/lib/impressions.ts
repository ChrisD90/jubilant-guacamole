import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { impressionTexts, placeholderImpressions, type Impression } from "@/content/impressions";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);

function titleFromFileName(file: string) {
  const words = path.parse(file).name.replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Impression";
}

/** Reads all photos from public/impressionen/, sorted by file name. Runs at build time. */
export async function getImpressions(): Promise<{ items: Impression[]; placeholder: boolean }> {
  "use cache";
  const dir = path.join(process.cwd(), "public", "impressionen");
  const files = (await readdir(dir).catch(() => [] as string[]))
    .filter(file => !file.startsWith(".") && IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "de", { numeric: true }));
  if (files.length === 0) return { items: placeholderImpressions, placeholder: true };
  return {
    placeholder: false,
    items: files.map(file => {
      const text = impressionTexts[file] ?? {};
      const title = text.title ?? titleFromFileName(file);
      return { src: `/impressionen/${encodeURIComponent(file)}`, title, caption: text.caption ?? "", alt: text.alt ?? title };
    }),
  };
}
