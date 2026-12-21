"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { verifyCaptcha } from "@/lib/altcha";
import { isValidEmail, MESSAGE_MIN_LENGTH } from "@/lib/contact-rules";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message" | "consent" | "captcha", string>>;
  values?: Record<string, string>;
};

const LIMITS = { name: 120, email: 200, phone: 60, event: 200, message: 5000 };
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const recent = new Map<string, number[]>();

function field(formData: FormData, key: keyof typeof LIMITS) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, LIMITS[key]) : "";
}

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter(time => now - time < RATE_WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > RATE_MAX;
}

function mailConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !CONTACT_TO) return null;
  const port = Number(SMTP_PORT ?? 587);
  return {
    transport: {
      host: SMTP_HOST,
      port,
      secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS ?? "" } : undefined,
    },
    to: CONTACT_TO,
    from: CONTACT_FROM ?? SMTP_USER ?? CONTACT_TO,
  };
}

export async function sendContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    event: field(formData, "event"),
    message: field(formData, "message"),
    consent: formData.get("consent") === "on" ? "on" : "",
  };

  // Honeypot: real visitors never see or fill this field.
  if (formData.get("website")) return { status: "success", message: "Vielen Dank! Ihre Nachricht ist angekommen." };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Bitte geben Sie Ihren Namen an.";
  if (!isValidEmail(values.email)) errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  if (values.message.length < MESSAGE_MIN_LENGTH) errors.message = "Bitte beschreiben Sie Ihr Anliegen in ein paar Worten.";
  if (!values.consent) errors.consent = "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.";
  if (Object.keys(errors).length) return { status: "error", message: "Bitte prüfen Sie die markierten Felder.", errors, values };

  if (!(await verifyCaptcha(formData.get("altcha")))) {
    return { status: "error", message: "Die Sicherheitsprüfung ist fehlgeschlagen. Bitte bestätigen Sie sie erneut.", errors: { captcha: "Bitte bestätigen Sie die Sicherheitsprüfung." }, values };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { status: "error", message: "Zu viele Anfragen. Bitte versuchen Sie es später erneut.", values };

  const config = mailConfig();
  const singleLineName = values.name.replace(/[\r\n]+/g, " ");
  const text = [
    `Name: ${singleLineName}`,
    `E-Mail: ${values.email}`,
    `Telefon: ${values.phone || "–"}`,
    `Veranstaltung (Datum/Ort): ${values.event || "–"}`,
    "",
    values.message,
  ].join("\n");

  if (!config) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[Kontaktformular] SMTP nicht konfiguriert – Nachricht nur protokolliert:\n" + text);
      return { status: "success", message: "Entwicklungsmodus: Nachricht wurde nur im Server-Log ausgegeben." };
    }
    console.error("[Kontaktformular] SMTP_HOST oder CONTACT_TO fehlt.");
    return { status: "error", message: "Das Formular ist gerade nicht erreichbar. Bitte versuchen Sie es später erneut.", values };
  }

  try {
    await nodemailer.createTransport(config.transport).sendMail({
      from: config.from,
      to: config.to,
      replyTo: { name: singleLineName, address: values.email },
      subject: `Website-Anfrage von ${singleLineName}`,
      text,
    });
  } catch (error) {
    console.error("[Kontaktformular] Versand fehlgeschlagen:", error);
    return { status: "error", message: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.", values };
  }

  return { status: "success", message: "Vielen Dank! Ihre Nachricht ist angekommen. Ich melde mich zeitnah bei Ihnen." };
}
