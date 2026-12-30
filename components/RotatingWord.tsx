"use client";

import { useEffect, useState } from "react";
import Underline from "@/components/Underline";

const HOLD_MS = 2600;
const FADE_MS = 300;

/*
  Aksentordet i heroen, med ord som byttes i fast rekkefølge.

  Alle ordene ligger usynlig i samme rute, så bredden følger det lengste
  ordet og linjen ikke hopper når ordet byttes. Skjermlesere får hele
  listen, mens det synlige ordet er skjult for dem.

  Serveren og brukere med redusert bevegelse ser bare første ord.
  Streken ligger i det synlige ordet, så den følger ordets bredde og
  tones ut sammen med ordet.
*/
export default function RotatingWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (words.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let swap: ReturnType<typeof setTimeout> | undefined;
    const tick = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setVisible(true);
      }, FADE_MS);
    }, HOLD_MS + FADE_MS);

    return () => {
      clearInterval(tick);
      if (swap) clearTimeout(swap);
    };
  }, [words.length]);

  return (
    <span className="relative inline-grid justify-items-start pb-[0.7em]">
      <span className="sr-only">{words.join(" ")}</span>
      {words.map((word) => (
        <span key={word} aria-hidden className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      <span
        aria-hidden
        className={`relative col-start-1 row-start-1 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {words[index]}
        <Underline className="pointer-events-none absolute left-0 top-[calc(100%+0.16em)] w-full text-ink opacity-60" />
      </span>
    </span>
  );
}
