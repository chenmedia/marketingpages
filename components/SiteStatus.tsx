"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/*
  Felles flate for 404 og feil. Språket leses av URL-en, fordi not-found
  ikke får locale som prop.
*/
export default function SiteStatus({
  kind,
  onRetry,
}: {
  kind: "not-found" | "error";
  onRetry?: () => void;
}) {
  const path = usePathname() || "/";
  const en = path === "/en" || path.startsWith("/en/");
  const home = en ? "/en" : "/";
  const contact = `${home}#kontakt`;

  const title = kind === "not-found"
    ? en
      ? "We can't find that page"
      : "Vi finner ikke siden"
    : en
      ? "Something went wrong"
      : "Noe gikk galt";
  const body = kind === "not-found"
    ? en
      ? "The address may be wrong, or the page has been moved."
      : "Adressen kan være feil, eller siden er flyttet."
    : en
      ? "The page didn't load. You can try again, or go back to the front page."
      : "Siden ble ikke lastet. Du kan prøve igjen, eller gå tilbake til forsiden.";

  return (
    <section className="mx-auto flex max-w-xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="meta-label text-smoke">{kind === "not-found" ? "404" : en ? "Error" : "Feil"}</p>
      <h1 className="display mt-4 text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-6 text-base leading-relaxed text-smoke">{body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={home}
          className="meta-label rounded-full bg-ink px-5 py-3 text-cream hover:bg-ink/85"
        >
          {en ? "Front page" : "Forsiden"}
        </Link>
        <Link
          href={contact}
          className="meta-label rounded-full border border-ink px-5 py-3 hover:bg-ink hover:text-cream"
        >
          {en ? "Contact" : "Kontakt"}
        </Link>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="meta-label rounded-full border border-ink px-5 py-3 hover:bg-ink hover:text-cream"
          >
            {en ? "Try again" : "Prøv igjen"}
          </button>
        )}
      </div>
    </section>
  );
}
