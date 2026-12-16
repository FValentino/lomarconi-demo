"use client";

import { useEffect, useState } from "react";

export function CartDrawerController() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    function handleFeedback(event: Event) {
      const customEvent = event as CustomEvent<{ message?: string }>;
      setMessage(customEvent.detail?.message ?? "Guardado en tu consulta");
      const timeoutId = window.setTimeout(() => setMessage(""), 1800);
      return () => window.clearTimeout(timeoutId);
    }

    window.addEventListener("store-consulta-feedback", handleFeedback);
    return () => window.removeEventListener("store-consulta-feedback", handleFeedback);
  }, []);

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed bottom-24 right-5 z-[60] max-w-[260px] border border-ink/10 bg-primary px-3 py-2 text-sm font-medium text-on-primary transition-opacity duration-300 sm:bottom-28 sm:right-7 ${
        message ? "opacity-100" : "opacity-0"
      }`}
    >
      {message}
    </div>
  );
}
