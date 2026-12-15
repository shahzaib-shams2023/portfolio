"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timerRef.current = window.setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <div className="contact-copy">
      <button
        type="button"
        className={status === "copied" ? "is-copied" : undefined}
        onClick={copy}
      >
        {status === "copied" ? "Copied ✓" : "Copy email"}
      </button>
      <span role="status" aria-live="polite">
        {status === "copied"
          ? "Email copied to clipboard."
          : status === "error"
            ? `Copy unavailable — the address is ${email}.`
            : ""}
      </span>
    </div>
  );
}
