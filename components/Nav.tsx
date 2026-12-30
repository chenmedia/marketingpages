import Link from "next/link";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { PHOTO_BASE_PATH, PHOTO_UI } from "@/lib/photography";
import { newsPath } from "@/lib/site";
import { SHOW_NEWS } from "@/lib/public-flags";
import { VIDEO_BASE_PATH, VIDEO_UI } from "@/lib/video";
import LocaleSwitch from "./LocaleSwitch";
import CtaButton from "./CtaButton";
import Logo from "./Logo";
import NavLink, { NavTrigger } from "./NavLink";

export default function Nav({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  /*
    localePath, ikke localeBase. localeBase("no") er "" med vilje, siden norsk
    ikke har prefiks i URL-en, men brukt rett som href blir markupen
    <a href="">, som nettleseren tolker som «last denne siden på nytt».
    localePath gir "/" for norsk og "/en" for engelsk.
  */
  const home = localePath(locale);
  const services = [
    {
      href: localePath(locale, PHOTO_BASE_PATH),
      label: PHOTO_UI.nav[locale],
      sub: PHOTO_UI.navSub[locale],
    },
    {
      href: localePath(locale, VIDEO_BASE_PATH),
      label: VIDEO_UI.nav[locale],
      sub: VIDEO_UI.navSub[locale],
    },
  ];
  /*
    Om oss må ha stien med seg. Seksjonen id="om" finnes bare på forsiden, så
    et rent «#om» er et blindspor fra de fire andre sidene.

    #kontakt under er derimot riktig som rent fragment: ContactCTA ligger på
    alle fem sider, og skal peke på sidens egen kontaktseksjon.
  */
  const links = [
    { href: localePath(locale, "/prosjekter"), label: dict.nav.projects },
    ...(SHOW_NEWS ? [{ href: newsPath(locale), label: dict.nav.news }] : []),
    { href: `${home}#om`, label: dict.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 max-md:overflow-x-clip border-b border-ink/10 bg-cream/90 backdrop-blur">
      <nav
        aria-label={locale === "no" ? "Hovedmeny" : "Main menu"}
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6"
      >
        <Link href={home} aria-label="Chen Media" className="shrink-0 text-ink">
          {/* Ordmerket gjør raden bredere enn 320–430 px. Merket alene holder seg innenfor. */}
          <span className="sm:hidden">
            <Logo variant="mark" />
          </span>
          <span className="hidden sm:contents">
            <Logo />
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {/* Hver li er flex, så lenke og trigger får lik bokskonstruksjon */}
          <li className="flex">
            <NavLink href={home}>{dict.nav.home}</NavLink>
          </li>
          {/* Tjeneste-dropdown — CSS-only via group-hover/focus-within */}
          <li className="group relative flex">
            <NavTrigger matches={services.map((s) => s.href)}>
              {dict.nav.services}
            </NavTrigger>
            <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="overflow-hidden rounded-lg border border-ink/10 bg-cream shadow-lg">
                {services.map((service) => (
                  <li key={service.href} className="border-b border-ink/5 last:border-0">
                    <Link href={service.href} className="block px-5 py-4 hover:bg-shell">
                      <span className="display block text-sm">{service.label}</span>
                      <span className="mt-0.5 block text-xs text-smoke">
                        {service.sub}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {links.map((link) => (
            <li key={link.href} className="flex">
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <LocaleSwitch locale={locale} />
          <CtaButton href="#kontakt" size="nav">{dict.nav.cta}</CtaButton>
        </div>
      </nav>

      {/* Mobil: sidelenkene bryter til neste linje, så siden ikke kan skyves sideveis. */}
      <div className="border-t border-ink/10 md:hidden">
        <ul
          aria-label={locale === "no" ? "Hovedmeny" : "Main menu"}
          className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2 sm:gap-x-5 sm:px-6"
        >
          {[...services, ...links].map((link) => (
            <li key={link.href} className="flex shrink-0">
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
