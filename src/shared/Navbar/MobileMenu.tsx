"use client";

import { useEffect, useRef, useState } from "react";
import { NavLinks } from "./NavLinks";
import { buildWaLink, waMessages } from "@/shared/whatsapp";

const PANEL_ID = "nav-menu-panel";

interface MobileMenuProps {
  whatsappNumber: string | null;
}

export function MobileMenu({ whatsappNumber }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const interviewHref = buildWaLink(waMessages.general, whatsappNumber);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="flex items-center gap-2 md:hidden">
        {interviewHref ? (
          <a
            href={interviewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center border border-primary bg-primary px-3 text-sm font-medium tracking-[0.01em] text-on-primary"
          >
            Pedí tu entrevista
          </a>
        ) : null}
        <button
          ref={toggleRef}
          type="button"
          aria-controls={PANEL_ID}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="nav-toggle size-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-secondary/60"
        >
          {open ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
              className="size-5"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
              className="size-5"
            >
              <path d="M4 6.5h16" />
              <path d="M4 12h16" />
              <path d="M4 17.5h16" />
            </svg>
          )}
        </button>
      </div>
      <div
        id={PANEL_ID}
        className={`nav-panel mt-1 w-full border border-ink/10 bg-surface px-2 py-3 ${
          open ? "is-open" : ""
        }`}
      >
        <NavLinks layout="panel" onNavigate={() => setOpen(false)} />
      </div>
    </>
  );
}
