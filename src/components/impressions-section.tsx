import { ImpressionsCarousel } from "@/components/impressions-carousel";
import { getImpressions } from "@/lib/impressions";

export async function ImpressionsSection() {
  const { items, placeholder } = await getImpressions();
  return <ImpressionsCarousel impressions={items} placeholder={placeholder} />;
}
