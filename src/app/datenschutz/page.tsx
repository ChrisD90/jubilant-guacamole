import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacy } from "@/content/legal";

export const metadata: Metadata = { title: "Datenschutzerklärung | EvenTHpixel" };

export default function Datenschutz() {
  return <LegalPage eyebrow="RECHTLICHES" title="Datenschutz" sections={privacy} />;
}
