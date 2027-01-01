"use client";

import { useActionState } from "react";
import { requestReset, type ResetState } from "./actions";

const field =
  "w-full rounded-lg border border-ink/15 bg-cream px-4 py-3 text-sm text-ink placeholder:text-smoke/70 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-ink";

export default function ResetForm() {
  const [state, action, pending] = useActionState<ResetState, FormData>(
    requestReset,
    {}
  );

  if (state.sent) {
    return (
      <p className="rounded-2xl border border-ink/10 bg-cream p-8 text-sm text-ink">
        Hvis e-posten finnes, har vi sendt deg en lenke.
      </p>
    );
  }

  return (
    <form action={action} className="space-y-4 rounded-2xl border border-ink/10 bg-cream p-8">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          E-post
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          autoFocus
          placeholder="kai@chenmedia.no"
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
        {pending ? "Sender …" : "Send lenke"}
      </button>
    </form>
  );
}
