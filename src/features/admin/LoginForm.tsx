"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block text-sm font-medium text-ink">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-2 min-h-12 w-full rounded-xl border border-ink/20 bg-white px-4 text-base text-ink"
        />
      </label>
      <label className="block text-sm font-medium text-ink">
        Contraseña
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 min-h-12 w-full rounded-xl border border-ink/20 bg-white px-4 text-base text-ink"
        />
      </label>
      {state.error ? <p role="alert" className="text-sm font-medium text-red-800">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-xl bg-ink px-5 font-medium text-white disabled:opacity-60"
      >
        {pending ? "Ingresando…" : "Ingresar al panel"}
      </button>
    </form>
  );
}