"use server";

import { createClient } from "@/lib/supabase/server";
import { recoveryOrigin } from "@/lib/auth/origin";
import { recoveryRedirectTo } from "@/lib/auth/recovery";

export type ResetState = { sent?: boolean; error?: string };

export async function requestReset(
  _prev: ResetState,
  formData: FormData
): Promise<ResetState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    return { error: "Fyll inn e-postadressen din." };
  }

  try {
    const origin = await recoveryOrigin();
    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: recoveryRedirectTo(origin),
    });
    if (error) {
      console.error("[auth] resetPasswordForEmail feilet:", error.message);
    }
  } catch (error) {
    console.error("[auth] kunne ikke sende tilbakestillingslenke:", error);
  }

  // Samme svar uansett om adressen finnes, så skjemaet ikke røper kontoer.
  return { sent: true };
}
