"use client";

import { FormEvent, useState } from "react";
import { envoyerMessage } from "@/src/lib/api";

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "");
    const nextErrors: Errors = {};

    if (!name) nextErrors.name = "Veuillez renseigner votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Veuillez saisir une adresse e-mail valide.";
    if (message.length < 10) nextErrors.message = "Votre message doit contenir au moins 10 caractères.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || website) return;

    setStatus("sending");
    await envoyerMessage({ name, email, message });
    setStatus("success");
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="name">Nom</label>
        <input id="name" name="name" autoComplete="name" aria-describedby="name-error" />
        {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
      </div>
      <div className="form-row">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" aria-describedby="email-error" />
        {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
      </div>
      <div className="form-row">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} aria-describedby="message-error" />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="primary-button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi…" : "Envoyer le message"}
      </button>
      {status === "success" && <p className="form-success" role="status">Merci ! Votre message a bien été envoyé.</p>}
    </form>
  );
}
