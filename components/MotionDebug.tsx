"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/*
  Midlertidig hjelp når ?debug-motion=1 står i adressen. Viser hva telefonen
  rapporterer om redusert bevegelse og om stripene faktisk har en animasjon.
  Uten parameteren rendres ingenting. Fjernes når mobilfeilen er avklart.
*/
type TrackSample = {
  name: string;
  animationName: string;
  playState: string;
  transform: string;
};

function readTracks(): TrackSample[] {
  return [".ticker-track", ".logo-ticker"].map((selector) => {
    const el = document.querySelector(selector);
    if (!el) {
      return {
        name: selector,
        animationName: "missing",
        playState: "missing",
        transform: "missing",
      };
    }
    const style = getComputedStyle(el);
    return {
      name: selector,
      animationName: style.animationName,
      playState: style.animationPlayState,
      transform: style.transform,
    };
  });
}

function subscribeToSearch() {
  return () => {};
}

function debugMotionEnabled() {
  return new URLSearchParams(window.location.search).get("debug-motion") === "1";
}

export default function MotionDebug() {
  const enabled = useSyncExternalStore(
    subscribeToSearch,
    debugMotionEnabled,
    () => false,
  );
  const [reduce, setReduce] = useState<boolean | null>(null);
  const [tracks, setTracks] = useState<TrackSample[]>([]);

  useEffect(() => {
    if (!enabled) return;

    const update = () => {
      setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setTracks(readTracks());
    };

    const timer = window.setInterval(update, 400);
    const first = window.setTimeout(update, 0);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(first);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        left: 8,
        right: 8,
        bottom: 8,
        zIndex: 80,
        padding: "10px 12px",
        background: "#111",
        color: "#fff",
        font: "12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace",
        borderRadius: 8,
      }}
    >
      <div>debug-motion</div>
      <div>prefers-reduced-motion: reduce = {String(reduce)}</div>
      {tracks.map((track) => (
        <div key={track.name}>
          {track.name}: {track.animationName} / {track.playState} / {track.transform}
        </div>
      ))}
    </div>
  );
}
