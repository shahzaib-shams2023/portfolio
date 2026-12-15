"use client";

import { useRef, useState } from "react";
import { contact } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "scope" | "message", string>>;

type Status = {
  kind: "idle" | "submitting" | "sent" | "fallback" | "error";
  message: string;
};

const scopes = [
  "Experiential / modern frontend",
  "Enterprise backend / APIs",
  "Full-stack product build",
  "Architecture, testing & cloud",
  "Mentorship & technical leadership",
  "Something else",
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    scope: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const formRef = useRef<HTMLFormElement>(null);

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!values.email.trim()) {
      next.email = "Please add an email address.";
    } else if (!emailPattern.test(values.email.trim())) {
      next.email = "That email address does not look right.";
    }
    if (!values.scope) next.scope = "Choose the closest engagement scope.";
    if (values.message.trim().length < 10) {
      next.message = "A sentence or two about the work is enough.";
    }
    return next;
  };

  const buildMailto = () => {
    const subject = `Portfolio enquiry — ${values.scope}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Engagement scope: ${values.scope}`,
      "",
      values.message.trim(),
    ].join("\n");
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setStatus({ kind: "idle", message: "" });
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${firstError}"]`)
          ?.focus();
      });
      return;
    }

    setStatus({ kind: "submitting", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          scope: values.scope,
          message: values.message.trim(),
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
        fieldErrors?: Errors;
      };

      if (response.ok && result.ok) {
        setValues({ name: "", email: "", scope: "", message: "" });
        setStatus({
          kind: "sent",
          message:
            "Thanks — your message was delivered. I'll get back to you soon.",
        });
        return;
      }

      if (response.status === 400 && result.fieldErrors) {
        setErrors(result.fieldErrors);
        setStatus({
          kind: "error",
          message: result.error ?? "Please correct the highlighted fields.",
        });
        return;
      }

      if (response.status === 501 || result.configured === false) {
        setStatus({
          kind: "fallback",
          message:
            result.error ??
            "Server email delivery is not configured yet. Use the direct email link below to send your message.",
        });
        return;
      }

      setStatus({
        kind: "error",
        message:
          result.error ??
          "Could not submit right now. You can send the message directly by email instead.",
      });
    } catch {
      setStatus({
        kind: "fallback",
        message:
          "Network or server endpoint unavailable. Use the pre-filled email draft below to send directly.",
      });
    }
  };

  return (
    <div className="contact-form-wrap">
      <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate>
        <div className="form-head">
          <h3>Start a conversation</h3>
          <span>Name · Email · Scope · Message</span>
        </div>

        <div className="form-row">
          <div className={`field ${errors.name ? "has-error" : ""}`}>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
              required
            />
            {errors.name ? (
              <span className="field__error" id="error-name">
                {errors.name}
              </span>
            ) : null}
          </div>
          <div className={`field ${errors.email ? "has-error" : ""}`}>
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              required
            />
            {errors.email ? (
              <span className="field__error" id="error-email">
                {errors.email}
              </span>
            ) : null}
          </div>
        </div>

        <div className={`field ${errors.scope ? "has-error" : ""}`}>
          <label htmlFor="contact-scope">Engagement scope</label>
          <select
            id="contact-scope"
            name="scope"
            value={values.scope}
            onChange={(event) => update("scope", event.target.value)}
            aria-invalid={Boolean(errors.scope)}
            aria-describedby={errors.scope ? "error-scope" : undefined}
            required
          >
            <option value="">Select a scope…</option>
            {scopes.map((scope) => (
              <option key={scope} value={scope}>
                {scope}
              </option>
            ))}
          </select>
          {errors.scope ? (
            <span className="field__error" id="error-scope">
              {errors.scope}
            </span>
          ) : null}
        </div>

        <div className={`field ${errors.message ? "has-error" : ""}`}>
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
            placeholder="What are you building, and where does it need to go?"
            required
          />
          {errors.message ? (
            <span className="field__error" id="error-message">
              {errors.message}
            </span>
          ) : null}
        </div>

        <div className="form-submit">
          <button
            className="btn"
            type="submit"
            disabled={status.kind === "submitting"}
          >
            {status.kind === "submitting" ? (
              "Sending…"
            ) : (
              <>
                Send message{" "}
                <span className="btn__arrow" aria-hidden="true">
                  ↗
                </span>
              </>
            )}
          </button>
          <p className="form-note">
            Messages are delivered securely to {contact.email}. If email
            delivery is unavailable, you can send the same details directly
            from your own mail app.
          </p>
          <div
            className={`form-status${status.kind !== "idle" ? ` form-status--${status.kind}` : ""}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
            {status.kind === "fallback" ? (
              <>
                {" "}
                <a className="form-status__link" href={buildMailto()}>
                  Open pre-filled email draft ↗
                </a>
              </>
            ) : null}
          </div>
        </div>
      </form>
    </div>
  );
}
