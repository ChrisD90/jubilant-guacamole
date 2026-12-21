import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return <footer className="wrap">
    <span>{site.name} / Planung · Video · Audio</span>
    <nav className="footer-links" aria-label="Rechtliches">
      <Link href="/impressum">Impressum</Link>
      <Link href="/datenschutz">Datenschutz</Link>
    </nav>
  </footer>;
}
