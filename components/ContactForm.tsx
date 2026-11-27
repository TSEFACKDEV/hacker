"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/i18n";
import { localePath, type Locale } from "@/lib/i18n/config";

type Status = {
  state: "success" | "error";
  message: string;
} | null;

type ContactFormProps = {
  recipient: string;
  locale: Locale;
  copy: Dictionary["form"];
  privacyLabel: string;
};

export function ContactForm({
  recipient,
  locale,
  copy,
  privacyLabel,
}: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = formRef.current;
    if (!form) {
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus({ state: "error", message: copy.validationError });
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("sujet") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const urgent = data.get("urgence") ? copy.yes : copy.no;

    const payload = {
      _subject: `${copy.labels.mailSubject} ${subject}`,
      _template: "table",
      _captcha: "false",
      _replyto: email,
      [copy.labels.name]: name,
      [copy.labels.email]: email,
      [copy.labels.subject]: subject,
      [copy.labels.urgent]: urgent,
      [copy.labels.description]: message,
    };

    setSending(true);
    setStatus(null);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = (await response.json()) as { success?: string | boolean };

      if (result.success === "false" || result.success === false) {
        throw new Error("FormSubmit rejected the request");
      }

      form.reset();
      setStatus({ state: "success", message: copy.success });
    } catch {
      setStatus({ state: "error", message: copy.error });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="mt-6 rounded-[5px] border border-line p-6 md:p-8.5"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="field">
          <label htmlFor="nom">
            {copy.name} <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            autoComplete="name"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">
            {copy.email} <span aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>

        <div className="field md:col-span-2">
          <label htmlFor="sujet">
            {copy.subject} <span aria-hidden="true">*</span>
          </label>
          <select id="sujet" name="sujet" required defaultValue="">
            <option value="" disabled>
              {copy.subjectPlaceholder}
            </option>
            {copy.subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className="field md:col-span-2">
          <label htmlFor="message">
            {copy.message} <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            placeholder={copy.messagePlaceholder}
          />
          <span className="text-[0.8rem] leading-[1.6] text-muted">
            {copy.messageHint}
          </span>
        </div>

        <div className="field md:col-span-2">
          <label className="consent">
            <input type="checkbox" name="consentement" required />
            <span>
              {copy.consent}{" "}
              <Link href={localePath(locale, "/confidentialite")}>
                {privacyLabel}
              </Link>
              . <span aria-hidden="true">*</span>
            </span>
          </label>
        </div>

        <div className="field md:col-span-2">
          <label className="consent">
            <input type="checkbox" name="urgence" />
            <span>{copy.urgente}</span>
          </label>
        </div>

        {/* Piège anti-robot : invisible pour les visiteurs. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="_honey">Ne pas remplir</label>
          <input type="text" id="_honey" name="_honey" tabIndex={-1} />
        </div>

        <div className="field md:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              className="btn btn-primary"
              type="submit"
              disabled={sending}
              aria-busy={sending}
            >
              {sending ? copy.sending : copy.submit}
            </button>
          </div>
          <p
            className="form-status"
            role="status"
            aria-live="polite"
            data-state={status?.state}
          >
            {status?.message ?? ""}
          </p>
        </div>
      </div>
    </form>
  );
}
