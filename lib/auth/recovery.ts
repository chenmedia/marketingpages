/*
  Passordlenken fra Supabase må treffe en URL som står på allow-listen.
  redirectTo med ?next=/auth/nytt-passord har skråstreker i query, og
  glob-mønstre som https://chenmedia.no/* matcher ofte ikke det. Da faller
  Supabase tilbake til Site URL, og brukeren lander på forsiden med ?code=.

  Derfor peker redirectTo på en egen sti uten query. Recovery-ruten vet
  selv at neste steg er /auth/nytt-passord.
*/

export const RECOVERY_CONFIRM_PATH = "/auth/confirm/recovery";
export const RECOVERY_NEXT_PATH = "/auth/nytt-passord";

const AUTH_CODE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isAuthConfirmPath(pathname: string): boolean {
  return pathname === "/auth/confirm" || pathname.startsWith("/auth/confirm/");
}

/** PKCE-koden fra Supabase er en UUID. Andre ?code= skal ikke kapre siden. */
export function isAuthCode(value: string | null | undefined): value is string {
  return Boolean(value && AUTH_CODE.test(value));
}

export function recoveryRedirectTo(origin: string): string {
  return new URL(RECOVERY_CONFIRM_PATH, origin).href;
}

/** Fang ?code= overalt unntatt confirm-rutene, som bytter koden selv. */
export function shouldForwardAuthCode(
  pathname: string,
  code: string | null
): code is string {
  return isAuthCode(code) && !isAuthConfirmPath(pathname);
}
