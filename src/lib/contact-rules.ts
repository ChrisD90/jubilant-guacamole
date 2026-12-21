// Shared by the contact form (to enable the submit button) and the server action (to validate).
export const MESSAGE_MIN_LENGTH = 10;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFields = { name: string; email: string; message: string; consent: boolean };

/** Returns the labels of required entries that are still missing or invalid. */
export function missingContactFields({ name, email, message, consent }: ContactFields) {
  const missing: string[] = [];
  if (!name.trim()) missing.push("Name");
  if (!EMAIL_PATTERN.test(email.trim())) missing.push("gültige E-Mail");
  if (message.trim().length < MESSAGE_MIN_LENGTH) missing.push(`Nachricht (mind. ${MESSAGE_MIN_LENGTH} Zeichen)`);
  if (!consent) missing.push("Datenschutz-Einwilligung");
  return missing;
}

export function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}
