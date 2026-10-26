import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Videotechnik für Live-Events",
  description: "Videotechnik für Konzerte, Unternehmenspräsentationen und Live-Events. Von der Planung bis zur Umsetzung.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="de"><body>{children}</body></html>;
}
