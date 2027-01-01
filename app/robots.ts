import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/*
  Offentlige sider kan indekseres. Admin, innlogging og auth skal ikke.
  Sitemap-adressen bygges fra siteUrl, så den ikke peker på vercel.app.
*/
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/logg-inn", "/auth"],
    },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
