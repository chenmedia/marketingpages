import Link from "next/link";

/*
  Pilleknapp med pil-i-sirkel, jf. referansedesignet:
  primær = svart pille, hvit tekst, hvit sirkel med svart pil.
*/
export default function CtaButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className = "",
  tabIndex,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "inverted";
  /** «nav» er den kompakte varianten i toppmenyen, så teksten ikke brekker på mobil. */
  size?: "default" | "nav";
  className?: string;
  tabIndex?: number;
}) {
  if (variant === "outline") {
    return (
      <Link
        href={href}
        className="meta-label inline-flex items-center rounded-full border border-ink px-6 py-3 transition-colors hover:bg-ink hover:text-cream"
      >
        {children}
      </Link>
    );
  }
  const nav = size === "nav";
  const inverted = variant === "inverted";
  return (
    <Link
      href={href}
      tabIndex={tabIndex}
      className={`meta-label group inline-flex shrink-0 items-center whitespace-nowrap rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none ${
        inverted
          ? "bg-cream text-ink hover:bg-bone focus-visible:outline-cream"
          : "bg-ink text-cream hover:bg-smoke focus-visible:outline-ink"
      } ${
        nav ? "gap-1.5 py-1.5 pl-3 pr-1 lg:gap-3 lg:py-2 lg:pl-5 lg:pr-2" : "gap-2 py-2 pl-4 pr-1.5 sm:gap-3 sm:pl-6 sm:pr-2"
      } ${className}`}
    >
      {children}
      <span
        aria-hidden
        className={`flex items-center justify-center rounded-full transition-transform group-hover:rotate-45 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 ${
          inverted ? "bg-ink text-cream" : "bg-cream text-ink"
        } ${
          nav ? "size-6 lg:size-7" : "size-7"
        }`}
      >
        <svg viewBox="0 0 16 16" fill="none" className="size-3">
          <path
            d="M4 12L12 4M12 4H6M12 4V10"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
