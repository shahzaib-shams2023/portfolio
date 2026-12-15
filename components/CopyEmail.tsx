"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied to clipboard.");
    } catch {
      setMessage(`Copy unavailable — the address is ${email}.`);
    }
  };

  return (
    <div className="contact-copy">
      <button type="button" onClick={copy}>
        Copy email
      </button>
      <span role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
