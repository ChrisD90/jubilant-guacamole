// Placeholder copy only. Replace with legally reviewed text before publishing.
const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
const loremShort = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

export const imprint = [
  { heading: "Angaben gemäß § 5 DDG", paragraphs: ["Vorname Nachname · EvenTHpixel", "Musterstraße 1, 12345 Musterstadt"] },
  { heading: "Kontakt", paragraphs: ["Telefon: +49 (0) 000 000000", "E-Mail: kontakt@example.com"] },
  { heading: "Umsatzsteuer-ID", paragraphs: ["Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE000000000"] },
  { heading: "Verantwortlich für den Inhalt", paragraphs: ["Vorname Nachname, Anschrift wie oben"] },
  { heading: "Haftung für Inhalte", paragraphs: [lorem, loremShort] },
  { heading: "Haftung für Links", paragraphs: [lorem] },
  { heading: "Urheberrecht", paragraphs: [loremShort] },
] as const;

export const privacy = [
  { heading: "1. Datenschutz auf einen Blick", paragraphs: [lorem, loremShort] },
  { heading: "2. Verantwortliche Stelle", paragraphs: ["Vorname Nachname · EvenTHpixel, Musterstraße 1, 12345 Musterstadt, kontakt@example.com", loremShort] },
  { heading: "3. Hosting", paragraphs: [lorem] },
  { heading: "4. Server-Logfiles", paragraphs: [lorem, loremShort] },
  { heading: "5. Kontaktformular und E-Mail-Kontakt", paragraphs: [lorem] },
  { heading: "6. Ihre Rechte", paragraphs: [loremShort, lorem] },
  { heading: "7. Änderungen dieser Datenschutzerklärung", paragraphs: [loremShort] },
] as const;
