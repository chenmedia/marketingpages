"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALE_COOKIE,
  localePath,
  locales,
  publicPath,
  type Locale,
} from "@/lib/i18n";
import { privacyPath } from "@/lib/site";

/*
  Bytter språk og bevarer siden man står på (/fotografering ↔ /en/fotografering).

  Norsk har ingen prefiks utad, så pathname er allerede den rene stien.
  Klikket setter også en cookie, slik at proxy.ts ikke sender brukeren
  tilbake til nettleserspråket ved neste besøk.
*/
/*
  Ligger utenfor komponenten med vilje: React Compiler tillater ikke at en
  komponent skriver til noe som er definert utenfor den.
*/
function rememberLocale(next: Locale) {
  /*
    Ett år, hele nettstedet. Ingen persondata, så ingen samtykke kreves.

    secure utelates på localhost, der protokollen er http og nettleseren
    ellers ville forkastet cookien uten et ord.
  */
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax${secure}`;
}

function hrefFor(next: Locale, rest: string) {
  // Personvern har ulik sti per språk. localePath ville pekt på /en/personvern.
  if (rest === "/personvern" || rest === "/privacy") return privacyPath(next);
  return localePath(next, rest);
}

export default function LocaleSwitch({ locale }: { locale: Locale }) {
  const rest = publicPath(usePathname() ?? "/");

  return (
    <div
      role="group"
      aria-label={locale === "no" ? "Språk" : "Language"}
      className="meta-label flex shrink-0 items-center gap-0.5 rounded-full border border-ink/20 p-0.5 sm:gap-1 sm:p-1"
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={hrefFor(l, rest)}
          hrefLang={l === "no" ? "nb" : "en"}
          lang={l === "no" ? "nb" : "en"}
          onClick={() => rememberLocale(l)}
          aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-1.5 py-1 transition-colors sm:px-2.5 ${
            l === locale ? "bg-ink text-cream" : "text-smoke hover:text-ink"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
