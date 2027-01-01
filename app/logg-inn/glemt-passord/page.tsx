import type { Metadata } from "next";
import Link from "next/link";
import ResetForm from "./ResetForm";

export const metadata: Metadata = {
  title: "Glemt passord · Chen Media",
  robots: { index: false, follow: false },
};

export default async function ForgotPasswordPage({
  searchParams,
}: PageProps<"/logg-inn/glemt-passord">) {
  const params = await searchParams;
  const invalidLink = params.feil === "lenke";

  return (
    <main className="w-full max-w-sm">
      <div className="mb-8 text-center">
        <p className="display text-2xl">Chen&nbsp;Media</p>
        <p className="mt-1 text-sm text-smoke">Glemt passord</p>
      </div>

      {invalidLink && (
        <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900">
          Lenken er ugyldig eller utløpt. Be om en ny lenke nedenfor.
        </p>
      )}

      <ResetForm />

      <p className="mt-4 text-center text-sm text-smoke">
        <Link href="/logg-inn" className="underline decoration-smoke/50 underline-offset-4 hover:text-ink">
          Tilbake til innlogging
        </Link>
      </p>
    </main>
  );
}
