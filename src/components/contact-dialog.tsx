"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ContactForm } from "@/components/contact-form";

/** Opens for any link or button marked with data-contact-open; without JavaScript those links jump to #kontakt. */
export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const sent = useRef(false);
  const [opened, setOpened] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const open = useCallback(() => {
    setOpened(true);
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);
  const markSent = useCallback(() => { sent.current = true; }, []);

  // Next.js keeps left pages hidden instead of unmounting them; a modal dialog left open
  // there would block the whole app, so close it whenever this page is hidden.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest?.("[data-contact-open]");
      if (!trigger) return;
      event.preventDefault();
      open();
    };
    document.addEventListener("click", onClick);
    const frame = window.location.hash === "#anfrage" ? requestAnimationFrame(open) : 0;
    return () => { cancelAnimationFrame(frame); document.removeEventListener("click", onClick); };
  }, [open]);

  return <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-dialog-title"
    onClose={() => { if (sent.current) { sent.current = false; setFormKey(key => key + 1); } }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="contact-dialog-inner">
      <div className="contact-dialog-head">
        <div><p className="eyebrow">KONTAKT</p><h2 id="contact-dialog-title">Ihr Projekt besprechen</h2></div>
        <button type="button" className="dialog-close" onClick={close} aria-label="Formular schließen">×</button>
      </div>
      {opened && <ContactForm key={formKey} onSuccess={markSent} onClose={close} />}
    </div>
  </dialog>;
}
