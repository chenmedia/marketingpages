"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type PasswordState = { error?: string };

const MIN_LENGTH = 8;

export async function updatePassword(
  _prev: PasswordState,
  formData: FormData
): Promise<PasswordState> {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (password.length < MIN_LENGTH) {
    return { error: "Passordet må være minst 8 tegn." };
  }
  if (password !== confirm) {
    return { error: "Passordene er ikke like." };
  }

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/logg-inn/glemt-passord");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/logg-inn/glemt-passord");
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return { error: "Kunne ikke lagre det nye passordet. Be om en ny lenke og prøv igjen." };
  }

  redirect("/admin");
}
