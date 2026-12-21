"use client";

import type {} from "altcha/types/react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { MESSAGE_MIN_LENGTH, missingContactFields } from "@/lib/contact-rules";

const initialState: ContactState = { status: "idle" };
type CaptchaWidget = HTMLElement & { reset?: () => void; verify?: () => Promise<unknown> };

export function ContactForm({ onSuccess, onClose }: { onSuccess: () => void; onClose: () => void }) {
  const [state, action, pending] = useActionState(sendContact, initialState);
  const captcha = useRef<CaptchaWidget>(null);
  const values = state.values ?? {};
  const errors = state.errors ?? {};

  const captchaStarted = useRef(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [missingFields, setMissingFields] = useState(() => missingContactFields({
    name: values.name ?? "", email: values.email ?? "", message: values.message ?? "", consent: values.consent === "on",
  }));
  const missing = captchaVerified ? missingFields : [...missingFields, "Sicherheitsprüfung"];
  const ready = missing.length === 0;

  function checkFields(form: HTMLFormElement) {
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | null);
    setMissingFields(missingContactFields({
      name: field("name")?.value ?? "",
      email: field("email")?.value ?? "",
      message: field("message")?.value ?? "",
      consent: !!field("consent")?.checked,
    }));
  }

  useEffect(() => {
    const widget = captcha.current;
    const onStateChange = (event: Event) => setCaptchaVerified((event as CustomEvent<{ state: string }>).detail?.state === "verified");
    let active = true;
    void import("altcha").then(() => import("altcha/i18n/de")).then(() => {
      if (active) widget?.addEventListener("statechange", onStateChange);
    });
    return () => { active = false; widget?.removeEventListener("statechange", onStateChange); };
  }, []);

  // Solve the captcha in the background once the visitor starts typing, not on any focus
  // (e.g. the privacy link). Visitors can also start it by ticking the captcha box.
  function startCaptcha(event: React.FormEvent<HTMLFormElement>) {
    checkFields(event.currentTarget);
    const target = event.target as HTMLElement;
    if (captchaStarted.current || !target.matches("input[type=text], input:not([type]), input[type=email], input[type=tel], textarea")) return;
    const widget = captcha.current;
    if (!widget?.verify || (widget as CaptchaWidget & { getState?: () => string }).getState?.() !== "unverified") return;
    captchaStarted.current = true;
    void widget.verify();
  }

  useEffect(() => {
    if (state.status === "success") onSuccess();
    // A used or rejected solution cannot be sent again.
    if (state.status === "error" && (errors.captcha || !state.errors)) {
      captcha.current?.reset?.();
      captchaStarted.current = false;
    }
  }, [state, errors.captcha, onSuccess]);

  if (state.status === "success") {
    return <div className="contact-success" role="status">
      <span className="service-number">NACHRICHT GESENDET</span>
      <p>{state.message}</p>
      <button className="button-link" type="button" onClick={onClose}>Schließen</button>
    </div>;
  }

  const error = (key: keyof typeof errors) => errors[key] && <span className="field-error" id={`contact-${key}-error`}>{errors[key]}</span>;
  const described = (key: keyof typeof errors) => errors[key] ? `contact-${key}-error` : undefined;

  return <form className="contact-form" action={action} onInput={startCaptcha} onChange={event => checkFields(event.currentTarget)} noValidate>
    <div className="form-row">
      <label>Name *<input name="name" autoComplete="name" required maxLength={120} defaultValue={values.name} aria-invalid={!!errors.name} aria-describedby={described("name")} />{error("name")}</label>
      <label>E-Mail *<input name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={values.email} aria-invalid={!!errors.email} aria-describedby={described("email")} />{error("email")}</label>
    </div>
    <div className="form-row">
      <label>Telefon<input name="phone" type="tel" autoComplete="tel" maxLength={60} defaultValue={values.phone} /></label>
      <label>Datum & Ort der Veranstaltung<input name="event" maxLength={200} defaultValue={values.event} /></label>
    </div>
    <label>Nachricht * (mind. {MESSAGE_MIN_LENGTH} Zeichen)<textarea name="message" rows={5} required maxLength={5000} placeholder="Was ist geplant und welche Unterstützung brauchen Sie?" defaultValue={values.message} aria-invalid={!!errors.message} aria-describedby={described("message")} />{error("message")}</label>
    <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="form-consent"><input type="checkbox" name="consent" required defaultChecked={values.consent === "on"} aria-invalid={!!errors.consent} aria-describedby={described("consent")} /><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Details in der <Link className="text-link" href="/datenschutz" target="_blank" rel="noopener">Datenschutzerklärung<span className="sr-only"> (öffnet in neuem Tab)</span></Link>. *</span></label>
    {error("consent")}
    <div className="form-captcha">
      <altcha-widget ref={captcha} challenge="/api/altcha" auto="off" language="de" suppressHydrationWarning />
      {error("captcha")}
    </div>
    {state.status === "error" && <p className="form-message" role="alert">{state.message}</p>}
    <button className="button-link" type="submit" disabled={pending || !ready} aria-describedby={ready ? undefined : "contact-submit-hint"}>{pending ? "Wird gesendet …" : "Anfrage senden"} <span aria-hidden="true">↗</span></button>
    {!ready && !pending && <p className="form-hint" id="contact-submit-hint">Noch offen: {missing.join(", ")}</p>}
  </form>;
}
