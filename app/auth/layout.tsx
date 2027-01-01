import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Nytt passord · Chen Media",
  robots: { index: false, follow: false },
};

/*
  Egen root layout, på samme måte som /logg-inn. Sidene ligger utenfor
  app/[locale]/ og skal ikke arve Nav eller indekseres.
*/
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full items-center justify-center bg-shell p-6">
        {children}
      </body>
    </html>
  );
}
