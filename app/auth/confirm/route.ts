import type { NextRequest } from "next/server";
import { confirmAuthRequest } from "@/lib/auth/confirm";

export async function GET(request: NextRequest) {
  return confirmAuthRequest(request, { defaultNext: "/admin" });
}
