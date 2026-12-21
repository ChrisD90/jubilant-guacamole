"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialState);
  const values = state.values ?? {};
  const errors = state.errors ?? {};

  if (state.status === "success") {
    return <div className="contact-panel contact-success" role="status"><span className="service-number">NACHRICHT GESENDET</span><p>{state.message}</p></div>;
  }

  const error = (key: keyof typeof errors) => errors[key] && <span className="field-error" id={`contact-${key}-error`}>{errors[key]}</span>;
  const described = (key: keyof typeof errors) => errors[key] ? `contact-${key}-error` : undefined;

  return <form className="contact-panel contact-form" action={action} noValidate>
    <span className="service-number">IHRE ANFRAGE</span>
    <div className="form-row">
      <label>Name *<input name="name" autoComplete="name" required maxLength={120} defaultValue={values.name} aria-invalid={!!errors.name} aria-describedby={described("name")} />{error("name")}</label>
      <label>E-Mail *<input name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={values.email} aria-invalid={!!errors.email} aria-describedby={described("email")} />{error("email")}</label>
    </div>
    <div className="form-row">
      <label>Telefon<input name="phone" type="tel" autoComplete="tel" maxLength={60} defaultValue={values.phone} /></label>
      <label>Datum & Ort der Veranstaltung<input name="event" maxLength={200} defaultValue={values.event} /></label>
    </div>
    <label>Nachricht *<textarea name="message" rows={5} required maxLength={5000} placeholder="Was ist geplant und welche Unterstützung brauchen Sie?" defaultValue={values.message} aria-invalid={!!errors.message} aria-describedby={described("message")} />{error("message")}</label>
    <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="form-consent"><input type="checkbox" name="consent" required aria-invalid={!!errors.consent} aria-describedby={described("consent")} /><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Details in der <Link className="text-link" href="/datenschutz">Datenschutzerklärung</Link>. *</span></label>
    {error("consent")}
    {state.status === "error" && <p className="form-message" role="alert">{state.message}</p>}
    <button className="button-link" type="submit" disabled={pending}>{pending ? "Wird gesendet …" : "Anfrage senden"} <span aria-hidden="true">↗</span></button>
  </form>;
}
