"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { resetPasswordAction, type ResetPasswordState } from "@/app/admin/password-reset-actions";
import { AdminSubmitButton } from "@/features/admin/AdminSubmitButton";

const initialState: ResetPasswordState = {};

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
      {off ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.4 5.2A9.8 9.8 0 0 1 12 5c5 0 9 4.4 9 7a11.6 11.6 0 0 1-2.4 3.4M6.3 6.4A11.9 11.9 0 0 0 3 12c0 2.6 4 7 9 7a9.6 9.6 0 0 0 3.6-.7" />
        </>
      ) : (
        <>
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPasswordAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  // Once the reset lands, drop the token from the address bar so it stops leaking into
  // access logs, browser history and shared screenshots.
  useEffect(() => {
    if (state.success) {
      window.history.replaceState(null, "", "/admin/cambiar-contrasena");
    }
  }, [state.success]);

  if (state.success) {
    return (
      <div className="mt-8 space-y-5">
        <p role="status" className="rounded-xl border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900">
          Contraseña actualizada. Ya podés ingresar con la contraseña nueva.
        </p>
        <Link
          href="/admin/login"
          className="block min-h-12 rounded-xl bg-ink px-5 py-3 text-center font-medium text-background"
        >
          Ir al ingreso
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="token" value={token} />
      <label className="block text-sm font-medium text-ink">
        Contraseña nueva
        <div className="relative mt-2">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            minLength={12}
            required
            className="min-h-12 w-full rounded-xl border border-ink/20 bg-surface py-3 pl-4 pr-12 text-base text-ink"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-ink/50 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <EyeIcon off={showPassword} />
          </button>
        </div>
      </label>
      <label className="block text-sm font-medium text-ink">
        Repetir contraseña
        <div className="relative mt-2">
          <input
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            minLength={12}
            required
            className="min-h-12 w-full rounded-xl border border-ink/20 bg-surface py-3 pl-4 pr-12 text-base text-ink"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-ink/50 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <EyeIcon off={showPassword} />
          </button>
        </div>
      </label>
      {state.error ? <p role="alert" className="text-sm font-medium text-red-800">{state.error}</p> : null}
      <AdminSubmitButton
        pendingLabel="Guardando…"
        className="min-h-12 w-full rounded-xl bg-ink px-5 font-medium text-background disabled:opacity-60"
      >
        Guardar contraseña
      </AdminSubmitButton>
    </form>
  );
}