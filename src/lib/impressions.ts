import "server-only";
import { impressionTexts, placeholderImpressions } from "@/content/impressions";
import { getFolderImages } from "@/lib/folder-images";

/** Photos from public/impressionen/. */
export function getImpressions() {
  return getFolderImages("impressionen", impressionTexts, placeholderImpressions);
}
