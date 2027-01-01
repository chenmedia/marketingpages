import Link from "next/link";
import { localeBase, type Dictionary, type Locale } from "@/lib/i18n";
import { PHOTO_BASE_PATH, PHOTO_UI } from "@/lib/photography";
import { VIDEO_BASE_PATH, VIDEO_UI } from "@/lib/video";
import { CONTENT_BASE_PATH, CONTENT_UI } from "@/lib/content";
import { aiPolicyPath, CLIENT_PORTAL_URL, newsPath, postalAddressLine, privacyPath, socialLinks } from "@/lib/site";
import { SHOW_NEWS } from "@/lib/public-flags";
import Logo from "./Logo";

const footerLink =
  "text-sm leading-relaxed text-sand transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream";

/* Enkle strekikoner. Lenken har aria-label, så ikonet er dekorativt. */
function SocialIcon({ name }: { name: (typeof socialLinks)[number]["name"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {name === "Instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <path d="M8 10.5V16M8 7.75v.01M11.5 16v-5.5M11.5 13c0-1.5 1-2.5 2.25-2.5S16 11.25 16 12.75V16" />
        </>
      )}
    </svg>
  );
}

export default function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const base = localeBase(locale);
  return (
    <footer data-tone="dark" className="border-t border-cream/15 bg-ink pb-24 text-cream md:pb-0">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-8 gap-y-12 px-4 py-14 sm:px-6 md:gap-x-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-x-16">
        <div className="col-span-2 md:col-span-1">
          <div className="flex h-10 items-center">
            <Logo className="text-cream" />
          </div>
          <p className="mt-5 max-w-xs text-base font-medium leading-relaxed text-cream">{dict.footer.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand">
            {locale === "no" ? "Medlem av " : "Member of "}
            <a
              href="https://fotografforbundet.no"
              target="_blank"
              rel="noopener"
              className="underline decoration-sand underline-offset-4 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              Norges Fotografforbund
            </a>
          </p>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-x-8 gap-y-12 md:contents lg:col-span-1 lg:grid lg:grid-cols-3 lg:gap-x-10">
        <div className="col-span-2 md:col-span-1">
          <p className="meta-label flex h-10 items-center text-sand">{dict.contact.label}</p>
          <div className="mt-5 space-y-2 text-sm leading-relaxed text-sand">
            <p>{dict.footer.orgLabel}</p>
            <p>{locale === "no" ? "org.nr. 830 162 232" : "org. no. 830 162 232"}</p>
            <p>{postalAddressLine}</p>
          </div>
          <ul className="mt-4 flex gap-4">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex size-8 items-center justify-center rounded-sm text-sand transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  <SocialIcon name={social.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="meta-label flex h-10 items-center text-sand">{dict.services.label}</p>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed">
            <li>
              <Link href={`${base}${PHOTO_BASE_PATH}`} className={footerLink}>
                {PHOTO_UI.nav[locale]}
              </Link>
            </li>
            <li>
              <Link href={`${base}${VIDEO_BASE_PATH}`} className={footerLink}>
                {VIDEO_UI.nav[locale]}
              </Link>
            </li>
            <li>
              <Link href={`${base}${CONTENT_BASE_PATH}`} className={footerLink}>
                {CONTENT_UI.nav[locale]}
              </Link>
            </li>
            <li>
              <Link href={`${base}/prosjekter`} className={footerLink}>
                {dict.nav.projects}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="meta-label flex h-10 items-center text-sand">{locale === "no" ? "Ressurser" : "Resources"}</p>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed">
            {CLIENT_PORTAL_URL && (
              <li>
                <a href={CLIENT_PORTAL_URL} className={footerLink}>
                  {locale === "no" ? "Kundeportal" : "Client portal"}
                  <span aria-hidden> ↗</span>
                </a>
              </li>
            )}
            <li>
              <Link href={privacyPath(locale)} className={footerLink}>
                {locale === "no" ? "Personvern" : "Privacy"}
              </Link>
            </li>
            <li>
              <Link href={aiPolicyPath(locale)} className={footerLink}>
                {locale === "no" ? "AI-policy" : "AI policy"}
              </Link>
            </li>
            {SHOW_NEWS && (
              <li>
                <Link href={newsPath(locale)} className={footerLink}>
                  {dict.nav.news}
                </Link>
              </li>
            )}
          </ul>
        </div>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-5xl px-4 py-5 text-sm text-sand sm:px-6">
          © {new Date().getFullYear()} {dict.footer.orgLabel}
        </p>
      </div>
    </footer>
  );
}
