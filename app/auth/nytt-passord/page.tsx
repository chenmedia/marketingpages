import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PasswordForm from "./PasswordForm";

export const metadata: Metadata = {
  title: "Nytt passord · Chen Media",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function NewPasswordPage() {
  let signedIn = false;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    signedIn = Boolean(user);
  } catch {
    signedIn = false;
  }

  if (!signedIn) {
    redirect("/logg-inn/glemt-passord");
  }

  return (
    <main className="w-full max-w-sm">
      <div className="mb-8 text-center">
        <p className="display text-2xl">Chen&nbsp;Media</p>
        <p className="mt-1 text-sm text-smoke">Velg et nytt passord</p>
      </div>
      <PasswordForm />
      <p className="mt-4 text-center text-sm text-smoke">
        <Link
          href="/admin"
          className="underline decoration-smoke/50 underline-offset-4 hover:text-ink"
        >
          Gå til admin
        </Link>
      </p>
    </main>
  );
}
