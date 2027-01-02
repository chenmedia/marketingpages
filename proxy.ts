import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { updateSession, withSessionCookies } from "@/lib/supabase/proxy";
import { SHOW_NEWS } from "@/lib/public-flags";
import { shouldForwardAuthCode } from "@/lib/auth/recovery";

/*
  Språkruting. Filstrukturen er app/[locale]/, men utad har norsk ingen prefiks:

    /fotografering     -> rewrite til /no/fotografering, adressefeltet står stille
    /en/fotografering  -> slipper rett gjennom
    /no/fotografering  -> 308 til /fotografering, ellers svarer to URL-er likt og
                       Google teller duplisert innhold

  Rewrite, ikke redirect, er poenget: proxyen velger hvilken ferdigbygde side
  som serveres, så sidene forblir statisk prerendret.

  NB: filen het middleware.ts fram til Next 16, som deprekerte det navnet.
*/

/** Plukker beste språk fra Accept-Language. Norsk er fallback. */
function fromAcceptLanguage(header: string | null): Locale {
  if (!header) return "no";

  // "en-GB,en;q=0.9,nb;q=0.8" -> [{ tag: "en-gb", q: 1 }, ...]
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params
        .map((p) => p.trim())
        .find((p) => p.startsWith("q="))
        ?.slice(2);
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    // nb og nn er norske varianter, no er makrospråket
    if (tag === "no" || tag.startsWith("no-") || tag.startsWith("nb") || tag.startsWith("nn")) {
      return "no";
    }
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  return "no";
}

/** Et manuelt valg vinner over nettleserens preferanse. */
function resolveLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved === "no" || saved === "en") return saved;
  return fromAcceptLanguage(request.headers.get("accept-language"));
}

/**
 * Stier som ikke skal gjennom språk-rewriten. Admin krever session.
 * Innlogging og passordflyten må også slippe gjennom uten å bli skrevet om
 * til /no/..., og /auth/confirm må kunne åpnes uten session.
 * PKCE-koder som lander utenfor confirm-rutene fanges øverst i proxy().
 */
function isAuthPath(pathname: string) {
  return (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/auth") ||
    pathname === "/logg-inn" ||
    pathname.startsWith("/logg-inn/")
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /*
    Hvis Supabase ikke får matche redirectTo, faller den tilbake til Site URL
    og sender PKCE-koden til forsiden. Fang koden før språkruting og rewrite,
    ellers blir ?code= liggende på en side som ikke kan bytte den mot session.
  */
  const code = request.nextUrl.searchParams.get("code");
  if (shouldForwardAuthCode(pathname, code)) {
    const target = request.nextUrl.clone();
    target.pathname = "/auth/confirm/recovery";
    target.search = "";
    target.searchParams.set("code", code);
    return NextResponse.redirect(target);
  }

  if (!SHOW_NEWS) {
    if (pathname === "/nyheter" || pathname === "/news") {
      return NextResponse.redirect(new URL("/", request.url), 307);
    }
    if (pathname === "/en/news" || pathname === "/en/nyheter") {
      return NextResponse.redirect(new URL("/en", request.url), 307);
    }
  }

  /*
    Kun admin og auth trenger session. Å kjøre Supabase-klienten på de
    offentlige sidene ville hengt Set-Cookie og no-store på dem, og dermed
    drept CDN-cachingen for hele nettstedet.
  */
  if (isAuthPath(pathname)) {
    const { response, user } = await updateSession(request);

    if (pathname.startsWith("/admin") && !user) {
      const target = new URL("/logg-inn", request.url);
      target.searchParams.set("neste", pathname);
      return withSessionCookies(NextResponse.redirect(target), response);
    }
    /*
      Bare selve innloggingssiden sender en innlogget bruker videre.
      /logg-inn/glemt-passord og /auth/* må kunne åpnes mens man har session,
      ellers rekker man ikke å velge nytt passord etter lenken i e-posten.
    */
    if (pathname === "/logg-inn" && user) {
      return withSessionCookies(
        NextResponse.redirect(new URL("/admin", request.url)),
        response
      );
    }
    return response;
  }

  // /no/ finnes ikke utad
  if (pathname === "/no" || pathname.startsWith("/no/")) {
    const stripped = pathname.slice(3) || "/";
    const target = new URL(stripped, request.url);
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  // Alt annet er norsk innhold. Førstegangsbesøkende med engelsk nettleser
  // sendes til /en; ellers serveres den norske siden på den rene URL-en.
  if (resolveLocale(request) === "en") {
    const target = new URL(`/en${pathname === "/" ? "" : pathname}`, request.url);
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target);
  }

  return NextResponse.rewrite(new URL(`/no${pathname === "/" ? "" : pathname}`, request.url));
}

export const config = {
  // Må treffe alle sider, men aldri statiske filer — ellers rewrites også
  // bilder og fonter i public/.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|fonts/|portfolio/|.*\\.[\\w]+$).*)",
  ],
};
