import Link from "next/link";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import LocaleSwitch from "./LocaleSwitch";
import CtaButton from "./CtaButton";
import Logo from "./Logo";
import NavLink from "./NavLink";
import ServicesMenu from "./ServicesMenu";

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
  /*
    Om oss må ha stien med seg. Seksjonen id="om" finnes bare på forsiden, så
    et rent «#om» er et blindspor fra de fire andre sidene.

    #kontakt under er derimot riktig som rent fragment: ContactCTA ligger på
    alle fem sider, og skal peke på sidens egen kontaktseksjon.
  */
  const projectsHref = localePath(locale, "/prosjekter");
  const aboutHref = `${home}#om`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <nav
        aria-label={locale === "no" ? "Hovedmeny" : "Main menu"}
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6"
      >
        <Link href={home} aria-label="Chen Media" className="shrink-0 text-ink">
          {/* Ordmerket gjør raden bredere enn 320–430 px. Merket alene holder seg innenfor. */}
          <span className="lg:hidden">
            <Logo variant="mark" />
          </span>
          <span className="hidden lg:contents">
            <Logo />
          </span>
        </Link>

        <ul className="hidden items-center gap-4 md:flex lg:gap-6">
          <li className="flex">
            <NavLink href={home}>{dict.nav.home}</NavLink>
          </li>
          <li className="flex">
            <ServicesMenu
              locale={locale}
              label={dict.nav.services}
              projectsHref={projectsHref}
              projectsLabel={dict.nav.projects}
              aboutHref={aboutHref}
              aboutLabel={dict.nav.about}
              variant="desktop"
            />
          </li>
          <li className="flex">
            <NavLink href={projectsHref}>{dict.nav.projects}</NavLink>
          </li>
          <li className="flex">
            <NavLink href={aboutHref}>{dict.nav.about}</NavLink>
          </li>
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div className="md:hidden">
            <ServicesMenu
              locale={locale}
              label={dict.nav.services}
              projectsHref={projectsHref}
              projectsLabel={dict.nav.projects}
              aboutHref={aboutHref}
              aboutLabel={dict.nav.about}
              variant="mobile"
            />
          </div>
          <LocaleSwitch locale={locale} />
          <CtaButton href="#kontakt" size="nav">{dict.nav.cta}</CtaButton>
        </div>
      </nav>
    </header>
  );
}
