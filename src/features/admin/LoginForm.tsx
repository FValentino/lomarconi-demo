"use client";

import { useActionState, useState } from "react";
import { loginAction, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = {};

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

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block text-sm font-medium text-ink">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-2 min-h-12 w-full rounded-xl border border-ink/20 bg-surface px-4 text-base text-ink"
        />
      </label>
      <label className="block text-sm font-medium text-ink">
        Contraseña
        <div className="relative mt-2">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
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
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-xl bg-ink px-5 font-medium text-background disabled:opacity-60"
      >
        {pending ? "Ingresando…" : "Ingresar al panel"}
      </button>
    </form>
  );
}