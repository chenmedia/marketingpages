"use client";

import { useActionState } from "react";
import { updatePassword, type PasswordState } from "./actions";

const field =
  "w-full rounded-lg border border-ink/15 bg-cream px-4 py-3 text-sm text-ink placeholder:text-smoke/70 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-ink";

export default function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(
    updatePassword,
    {}
  );

  return (
    <form action={action} className="space-y-4 rounded-2xl border border-ink/10 bg-cream p-8">
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
          Nytt passord
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          autoFocus
          className={field}
        />
      </div>

      <div>
        <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium">
          Gjenta passord
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className={field}
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="meta-label w-full rounded-lg bg-ink px-4 py-3.5 text-cream transition-colors hover:bg-smoke disabled:opacity-60"
      >
        {pending ? "Lagrer …" : "Lagre passord"}
      </button>
    </form>
  );
}
