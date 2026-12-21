import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { imprint } from "@/content/legal";

export const metadata: Metadata = { title: "Impressum | EvenTHpixel" };

export default function Impressum() {
  return <LegalPage eyebrow="RECHTLICHES" title="Impressum" sections={imprint} />;
}
