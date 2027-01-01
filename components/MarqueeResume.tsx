"use client";

import { useEffect } from "react";

/*
  iOS Safari og innebygde WKWebView-er starter ikke alltid CSS-animasjonen
  når siden lastes, særlig inne i overflow: hidden. Hvis sporet ikke har en
  løpende animasjon, og brukeren ikke har bedt om redusert bevegelse, startes
  den på nytt etter layout. Når Reduce Motion er på, gjør vi ingenting:
  da skal stripene stå stille.
*/
function resumeMarquees() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document
    .querySelectorAll<HTMLElement>(".ticker-track, .logo-ticker")
    .forEach((track) => {
      const animations =
        typeof track.getAnimations === "function" ? track.getAnimations() : [];
      const running = animations.some(
        (animation) => animation.playState === "running",
      );
      if (running) return;

      track.style.setProperty("animation", "none");
      track.style.setProperty("-webkit-animation", "none");
      void track.offsetWidth;
      track.style.removeProperty("animation");
      track.style.removeProperty("-webkit-animation");
    });
}

export default function MarqueeResume() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(resumeMarquees, 250);

    const onVisible = () => {
      if (document.visibilityState === "visible") resumeMarquees();
    };

    document.addEventListener("visibilitychange", onVisible);
    reduce.addEventListener("change", resumeMarquees);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
      reduce.removeEventListener("change", resumeMarquees);
    };
  }, []);

  return null;
}
