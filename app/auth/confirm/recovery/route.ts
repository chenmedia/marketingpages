import type { NextRequest } from "next/server";
import { confirmAuthRequest } from "@/lib/auth/confirm";
import { RECOVERY_NEXT_PATH } from "@/lib/auth/recovery";

/*
  redirectTo i glemt-passord peker hit, uten query. Etter vellykket
  code- eller token-bytte går brukeren alltid til nytt passord.
*/
export async function GET(request: NextRequest) {
  return confirmAuthRequest(request, {
    defaultNext: RECOVERY_NEXT_PATH,
    forceNext: true,
  });
}
