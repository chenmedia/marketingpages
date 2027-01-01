"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/i18n";
import { isOfficeHours } from "@/lib/office-hours";
import CtaButton from "./CtaButton";
import LiveDot from "./LiveDot";

/*
  Sticky bunnbar à la TON: tilgjengelighetssignal + CTA, nede til høyre.

  Klientkomponent av to grunner, som trekker i samme retning:

    - Den skal først komme til syne når man har begynt å scrolle.
    - Prikken skal lyse grønt i kontortid, og kontortid må regnes ut i
      nettleseren. Sidene er statiske, så et serversvar ville frosset på
      byggetidspunktet.

  Rekkefølgen redder oss fra hydreringssprik: baren er skjult til man
  scroller, og da har effekten for lengst satt riktig tilstand.
*/

/** Hvor langt man må ha scrollet før baren dukker opp. */
const REVEAL_AT = 240;

/*
  Ingen locale-prop på lenken: den er et rent fragment.

  «Ledig for arrangementet ditt» og kontortid-teksten vises bare når den
  offentlige kalenderen har en dato med ledig kapasitet. Uten det er
  banneret ikke dekket av ekte data, og det skal ikke stå i HTML-en.
*/
export default function StickyBar({
  dict,
  showAvailability,
}: {
  dict: Dictionary;
  showAvailability: boolean;
}) {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [inBottom, setInBottom] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);
  const visible = shown && !inBottom;

  useEffect(() => {
    // Sett bare state når verdien faktisk endrer seg, ikke per scroll-event
    const onScroll = () => setShown(window.scrollY > REVEAL_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets: Element[] = [];
    const contact = document.getElementById("kontakt");
    const footer = document.querySelector("footer");
    if (contact) targets.push(contact);
    if (footer) targets.push(footer);

    if (targets.length === 0) return;

    const seen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      setInBottom(seen.size > 0);
    });
    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const dark = [...document.querySelectorAll("[data-tone='dark']")];
    if (dark.length === 0) return;

    const update = () => {
      const node = bar.current;
      if (!node) return;
      const box = node.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      setOnDark(
        dark.some((section) => {
          const rect = section.getBoundingClientRect();
          return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        })
      );
    };

    update();
    const observer = new IntersectionObserver(update, { threshold: [0, 0.01, 1] });
    for (const section of dark) observer.observe(section);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname, visible]);

  useEffect(() => {
    // Hvert minutt, så en fane som står åpen ikke lyser grønt etter 16.00
    const tick = () => setOpen(isOfficeHours(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      ref={bar}
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-3 transition-all duration-300 motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {showAvailability && (
        <span
          className={`meta-label hidden items-center gap-2 rounded-full px-4 py-2 shadow-lg md:flex ${
            onDark ? "bg-cream text-ink" : "bg-ink text-cream"
          }`}
        >
          <LiveDot live={open} />
          {/*
            Fargen alene kan ikke bære informasjonen, jf. WCAG 1.4.1. Prikken er
            aria-hidden, så tilstanden står som tekst for skjermlesere.
          */}
          <span className="sr-only">
            {open ? dict.sticky.openNow : dict.sticky.closedNow}
          </span>
          {dict.sticky.available}
        </span>
      )}
      {/*
        Samme knapp som i toppmenyen. Over mørke seksjoner inverteres den,
        så den fortsatt synes.
      */}
      <CtaButton
        href="#kontakt"
        size="nav"
        variant={onDark ? "inverted" : "primary"}
        tabIndex={visible ? undefined : -1}
        className="shadow-lg"
      >
        {dict.sticky.cta}
      </CtaButton>
    </div>
  );
}
