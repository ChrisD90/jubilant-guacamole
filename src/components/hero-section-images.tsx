import { HeroCarousel } from "@/components/hero-carousel";
import { placeholderHero, heroTexts } from "@/content/hero";
import { getFolderImages } from "@/lib/folder-images";

/** Images from public/hero/, or the placeholders while the folder is empty. */
export async function HeroImages() {
  const { items } = await getFolderImages("hero", heroTexts, placeholderHero);
  return <HeroCarousel images={items} />;
}
