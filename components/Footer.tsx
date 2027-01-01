import Link from "next/link";
import { localeBase, type Dictionary, type Locale } from "@/lib/i18n";
import { PHOTO_BASE_PATH, PHOTO_UI } from "@/lib/photography";
import { VIDEO_BASE_PATH, VIDEO_UI } from "@/lib/video";
import { CONTENT_BASE_PATH, CONTENT_UI } from "@/lib/content";
import { aiPolicyPath, CLIENT_PORTAL_URL, newsPath, postalAddressLine, privacyPath, socialLinks } from "@/lib/site";
import { SHOW_NEWS } from "@/lib/public-flags";
import Logo from "./Logo";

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
    <footer className="border-t border-cream/15 bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo className="text-cream" />
          <p className="max-w-sm text-base font-medium leading-relaxed text-cream">{dict.footer.tagline}</p>
          <p className="max-w-xs text-sm leading-relaxed text-sand">
            {locale === "no" ? "Medlem av " : "Member of "}
            <a
              href="https://fotografforbundet.no"
              target="_blank"
              rel="noopener"
              className="underline decoration-sand underline-offset-4 hover:text-butter focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              Norges Fotografforbund
            </a>
          </p>
        </div>

        <div className="space-y-2">
          <p className="meta-label text-sand">{dict.contact.label}</p>
          <p className="text-sm text-sand">{dict.footer.orgLabel}</p>
          <p className="text-sm text-sand">
            {locale === "no" ? "org.nr. 830 162 232" : "org. no. 830 162 232"}
          </p>
          <p className="text-sm text-sand">{postalAddressLine}</p>
          <ul className="flex gap-3 pt-2">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex rounded-sm hover:text-butter focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  <SocialIcon name={social.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="meta-label text-sand">{dict.services.label}</p>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href={`${base}${PHOTO_BASE_PATH}`} className="hover:text-butter">
                {PHOTO_UI.nav[locale]}
              </Link>
            </li>
            <li>
              <Link href={`${base}${VIDEO_BASE_PATH}`} className="hover:text-butter">
                {VIDEO_UI.nav[locale]}
              </Link>
            </li>
            <li>
              <Link href={`${base}${CONTENT_BASE_PATH}`} className="hover:text-butter">
                {CONTENT_UI.nav[locale]}
              </Link>
            </li>
            <li>
              <Link href={`${base}/prosjekter`} className="hover:text-butter">
                {dict.nav.projects}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="meta-label text-sand">{locale === "no" ? "Ressurser" : "Resources"}</p>
          <ul className="space-y-1 text-sm">
            {CLIENT_PORTAL_URL && (
              <li>
                <a href={CLIENT_PORTAL_URL} className="hover:text-butter">
                  {locale === "no" ? "Kundeportal" : "Client portal"}
                  <span aria-hidden> ↗</span>
                </a>
              </li>
            )}
            <li>
              <Link href={privacyPath(locale)} className="hover:text-butter">
                {locale === "no" ? "Personvern" : "Privacy"}
              </Link>
            </li>
            <li>
              <Link href={aiPolicyPath(locale)} className="hover:text-butter">
                {locale === "no" ? "AI-policy" : "AI policy"}
              </Link>
            </li>
            {SHOW_NEWS && (
              <li>
                <Link href={newsPath(locale)} className="hover:text-butter">
                  {dict.nav.news}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <p className="meta-label mx-auto max-w-6xl px-4 py-4 text-sand sm:px-6">
          © {new Date().getFullYear()} {dict.footer.orgLabel}
        </p>
      </div>
    </footer>
  );
}
