import PlaceholderImage from "./PlaceholderImage";
import type { Locale } from "@/lib/i18n";

// Åtte rammer, hver med sin egen slot, styrt fra /admin/bilder
const frames = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `stripe-${n}`);

// Full-bredde rullende fotostripe. Innholdet dupliseres for sømløs loop.
// Ved redusert bevegelse skjules kopien, og stripen kan sveipes.
export default function PhotoTicker({
  scrollLabel,
  swipeHint,
  locale = "no",
}: {
  scrollLabel: string;
  swipeHint: string;
  locale?: Locale;
}) {
  return (
    <div>
      <section
        aria-label={scrollLabel}
        tabIndex={0}
        className="marquee-viewport border-y border-ink/10 bg-shell"
      >
        <div className="ticker-track flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="marquee-copy flex shrink-0"
            >
              {frames.map((slot) => (
                <PlaceholderImage
                  key={`${copy}-${slot}`}
                  slot={slot}
                  locale={locale}
                  label=""
                  sizes="288px"
                  className="h-36 w-56 shrink-0 border-r border-ink/10 sm:h-44 sm:w-72"
                />
              ))}
            </div>
          ))}
        </div>
      </section>
      <p aria-hidden className="marquee-swipe-hint meta-label mt-2.5 px-4 text-smoke sm:px-6">
        {swipeHint}
      </p>
    </div>
  );
}
