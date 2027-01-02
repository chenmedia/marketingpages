import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { safeInternalPath } from "@/lib/auth/internal-path";
import type { Database } from "@/lib/supabase/database.types";
import { supabaseEnv } from "@/lib/supabase/env";

const OTP_TYPES = new Set<EmailOtpType>([
  "recovery",
  "email",
  "invite",
  "magiclink",
  "signup",
  "email_change",
]);

function redirectTo(path: string, cookiesFrom?: NextResponse) {
  // Relativ Location holder brukeren på samme vert, også på preview.
  const response = new NextResponse(null, {
    status: 307,
    headers: { Location: path },
  });
  if (cookiesFrom) {
    for (const cookie of cookiesFrom.cookies.getAll()) {
      response.cookies.set(cookie);
    }
  }
  return response;
}

function fail() {
  return redirectTo("/logg-inn/glemt-passord?feil=lenke");
}

function otpType(value: string | null): EmailOtpType | null {
  if (!value) return null;
  return OTP_TYPES.has(value as EmailOtpType) ? (value as EmailOtpType) : null;
}

type ConfirmOptions = {
  defaultNext: string;
  /** Recovery-ruten skal alltid videre til nytt passord, uansett ?next=. */
  forceNext?: boolean;
};

/*
  Landingspunkt for lenken i passord-e-posten.

  To former støttes:
  - token_hash + type, fra malen som peker hit direkte. verifyOtp lager session.
  - code, fra PKCE når Supabase selv sender brukeren tilbake hit.
    exchangeCodeForSession bytter koden mot session.

  Ugyldig eller utløpt lenke går tilbake til glemt-passord med en tydelig
  melding. next må være en intern sti.
*/
export async function confirmAuthRequest(
  request: NextRequest,
  { defaultNext, forceNext = false }: ConfirmOptions
) {
  const params = request.nextUrl.searchParams;
  const next = forceNext
    ? defaultNext
    : safeInternalPath(params.get("next"), defaultNext);
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = otpType(params.get("type"));

  const env = supabaseEnv();
  if (!env) return fail();

  /*
    Cookies må skrives på den responsen vi faktisk returnerer. En redirect
    som lages etterpå mister ellers session-cookiene fra verifyOtp.
  */
  let cookieJar = NextResponse.next({ request });
  const supabase = createServerClient<Database>(env.url, env.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        cookieJar = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          cookieJar.cookies.set(name, value, options);
        }
      },
    },
  });

  try {
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) return fail();
    } else if (tokenHash && type) {
      const { error } = await supabase.auth.verifyOtp({
        type,
        token_hash: tokenHash,
      });
      if (error) return fail();
    } else {
      return fail();
    }
  } catch {
    return fail();
  }

  return redirectTo(next, cookieJar);
}
