"use client";

import { useLayoutEffect, useRef, useState } from "react";

/*
  Dekorativ understrek. Dette er IKKE logoen.

  Bølgen tegnes i piksler etter den målte bredden, så streken er like tykk
  og bølgelengden like lang for hvert ord. Lengre ord får flere bølger,
  ikke en strukket kurve. Logoen ligger i components/Logo.tsx.
*/

const WAVELENGTH_EM = 1.28;
const AMPLITUDE_EM = 0.1;
const STROKE_EM = 0.048;

function wavePath(width: number, height: number, wavelength: number, amplitude: number, inset: number) {
  const start = inset;
  const end = Math.max(start, width - inset);
  const mid = height / 2;
  const span = end - start;
  const steps = Math.max(12, Math.ceil(span / 2));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = start + (span * i) / steps;
    const y = mid + amplitude * Math.sin((2 * Math.PI * (x - start)) / wavelength);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

export default function Underline({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0, em: 16 });

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const update = () => {
      const rect = svg.getBoundingClientRect();
      const em = Number.parseFloat(getComputedStyle(svg).fontSize) || 16;
      setBox((prev) =>
        prev.width === rect.width && prev.height === rect.height && prev.em === em
          ? prev
          : { width: rect.width, height: rect.height, em },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  const wavelength = box.em * WAVELENGTH_EM;
  const amplitude = box.em * AMPLITUDE_EM;
  const stroke = Math.max(1.25, box.em * STROKE_EM);
  const height = box.height || amplitude * 2 + stroke;
  const width = box.width;
  const inset = stroke / 2;

  return (
    <svg
      ref={ref}
      viewBox={width > 0 ? `0 0 ${width} ${height}` : "0 0 1 1"}
      fill="none"
      aria-hidden
      overflow="visible"
      className={`block h-[0.42em] ${className}`}
    >
      {width > inset * 2 && (
        <path
          d={wavePath(width, height, wavelength, amplitude, inset)}
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
