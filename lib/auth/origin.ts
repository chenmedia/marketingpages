import { headers } from "next/headers";

const PRODUCTION_ORIGIN = "https://chenmedia.no";

/*
  redirectTo i passord-e-posten må treffe den verten brukeren faktisk står på.
  Produksjon er alltid chenmedia.no. Preview og lokal kjøring må bruke sin
  egen vert, ellers lander lenken på et annet miljø enn det som ba om den.

  Host-headeren stoles bare på når den er vår egen: produksjonsdomenet,
  en Vercel-preview for dette prosjektet, eller localhost.
*/
function allowedHost(host: string): boolean {
  if (host === "chenmedia.no" || host === "www.chenmedia.no") return true;
  if (host === "localhost" || host.startsWith("localhost:")) return true;
  if (host === "127.0.0.1" || host.startsWith("127.0.0.1:")) return true;
  if (host === "chenmedia-marketingpages.vercel.app") return true;
  return /^chenmedia-marketingpages(?:-[a-z0-9-]+)?-chen-media-s-projects\.vercel\.app$/.test(
    host
  );
}

function originForHost(host: string, proto: string): string | null {
  if (!allowedHost(host)) return null;
  if (host === "chenmedia.no" || host === "www.chenmedia.no") return PRODUCTION_ORIGIN;
  const local = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const scheme = local && proto === "http" ? "http" : "https";
  return `${scheme}://${host}`;
}

export async function recoveryOrigin(): Promise<string> {
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_ORIGIN;

  const head = await headers();
  const host = (head.get("x-forwarded-host") ?? head.get("host") ?? "")
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  const proto = (head.get("x-forwarded-proto") ?? "https").split(",")[0]?.trim() || "https";

  if (host) {
    const origin = originForHost(host, proto);
    if (origin) return origin;
  }

  const vercelHost = process.env.VERCEL_URL?.trim().toLowerCase();
  if (vercelHost) {
    const origin = originForHost(vercelHost, "https");
    if (origin) return origin;
  }

  return "http://localhost:3000";
}
