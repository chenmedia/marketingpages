import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "404 | Chen Media",
};

/*
  Ukjente URL-er treffer ikke [locale]-layouten. Siden må derfor ha egen
  html og body. Språket tas fra Accept-Language, ikke fra en sti.
*/
export default async function GlobalNotFound() {
  const language = (await headers()).get("accept-language") ?? "";
  const en = language.toLowerCase().startsWith("en");
  const home = en ? "/en" : "/";

  return (
    <html lang={en ? "en" : "nb"} className={jakarta.className}>
      <body className="min-h-full bg-white text-neutral-950 antialiased">
        <main className="mx-auto flex max-w-xl flex-col items-start px-4 py-24">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            {en ? "We can't find that page" : "Vi finner ikke siden"}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-neutral-600">
            {en
              ? "The address may be wrong, or the page has been moved."
              : "Adressen kan være feil, eller siden er flyttet."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={home} className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white">
              {en ? "Front page" : "Forsiden"}
            </Link>
            <Link
              href={`${home}#kontakt`}
              className="rounded-full border border-neutral-950 px-5 py-3 text-sm font-semibold"
            >
              {en ? "Contact" : "Kontakt"}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
