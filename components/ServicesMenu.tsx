"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { servicesMenu, type MenuColumn } from "@/lib/services-menu";

function MenuColumns({
  columns,
  onNavigate,
}: {
  columns: MenuColumn[];
  onNavigate: () => void;
}) {
  return (
    <div className="grid gap-8 md:grid-cols-3 md:gap-6">
      {columns.map((column) => (
        <div key={column.label} className="min-w-0">
          <p className="meta-label text-smoke">{column.label}</p>
          <ul className="mt-3 space-y-1">
            {column.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="flex min-h-12 items-start gap-3 rounded-xl px-2 py-2 hover:bg-shell focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-shell text-lg"
                  >
                    {item.emoji}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{item.title}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-smoke">{item.detail}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={column.moreHref}
            onClick={onNavigate}
            className="meta-label mt-3 inline-flex min-h-11 items-center gap-2 px-2 text-ink hover:text-smoke"
          >
            {column.moreLabel}
            <span aria-hidden>→</span>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default function ServicesMenu({
  locale,
  label,
  projectsHref,
  projectsLabel,
  aboutHref,
  aboutLabel,
  variant,
}: {
  locale: Locale;
  label: string;
  projectsHref: string;
  projectsLabel: string;
  aboutHref: string;
  aboutLabel: string;
  variant: "desktop" | "mobile";
}) {
  const columns = servicesMenu(locale);
  const pathname = usePathname();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerType = useRef<string | null>(null);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setDesktopOpen(false);
    setMobileOpen(false);
  }

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function closeAll() {
    clearCloseTimer();
    setDesktopOpen(false);
    setMobileOpen(false);
  }

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!desktopOpen || !panel) return;
    panel.style.transform = "translateX(-50%)";
    const rect = panel.getBoundingClientRect();
    let shift = 0;
    if (rect.left < 16) shift = 16 - rect.left;
    if (rect.right > window.innerWidth - 16) shift = window.innerWidth - 16 - rect.right;
    if (shift !== 0) panel.style.transform = `translateX(calc(-50% + ${shift}px))`;
  }, [desktopOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeAll();
    }
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) closeAll();
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      clearCloseTimer();
    };
    // closeAll is stable enough for this mount-only listener.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openLabel = locale === "no" ? "Meny" : "Menu";
  const closeLabel = locale === "no" ? "Lukk meny" : "Close menu";

  return (
    <div ref={rootRef} className={variant === "mobile" ? "contents" : "relative"}>
      {variant === "desktop" && (
      <div
        className="relative"
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          clearCloseTimer();
          setDesktopOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          clearCloseTimer();
          closeTimer.current = setTimeout(() => setDesktopOpen(false), 120);
        }}
      >
        <button
          type="button"
          className={`meta-label flex items-center gap-1 whitespace-nowrap transition-colors hover:text-ink ${
            desktopOpen ? "text-ink" : "text-smoke"
          }`}
          aria-expanded={desktopOpen}
          aria-controls={menuId}
          aria-haspopup="true"
          onPointerDown={(event) => {
            lastPointerType.current = event.pointerType;
          }}
          onClick={(event) => {
            const pointerType = lastPointerType.current;
            lastPointerType.current = null;
            /*
              Mus: hover har allerede åpnet menyen, så et klikk skal ikke
              lukke den. Berøring, penn, Enter og mellomrom veksler.
            */
            if (pointerType === "mouse" && event.detail !== 0) {
              setDesktopOpen(true);
              return;
            }
            setDesktopOpen((open) => !open);
          }}
        >
          {label}
          <svg viewBox="0 0 12 12" className={`size-2.5 transition-transform ${desktopOpen ? "rotate-180" : ""}`} fill="none" aria-hidden>
            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div
          ref={panelRef}
          id={menuId}
          hidden={!desktopOpen}
          className="absolute left-1/2 top-full z-50 w-[min(68rem,calc(100vw-2rem))] -translate-x-1/2 pt-3"
        >
          <div className="rounded-2xl border border-ink/10 bg-cream p-5 shadow-xl shadow-ink/10">
            <MenuColumns columns={columns} onNavigate={closeAll} />
          </div>
        </div>
      </div>
      )}

      {variant === "mobile" && (
      <>
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink"
        aria-expanded={mobileOpen}
        aria-controls={`${menuId}-mobile`}
        aria-label={mobileOpen ? closeLabel : openLabel}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
          {mobileOpen ? (
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          ) : (
            <path d="M4 6H16M4 10H16M4 14H16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          )}
        </svg>
      </button>

      <div
        id={`${menuId}-mobile`}
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-ink/10 bg-cream px-4 py-4 shadow-lg"
      >
        <MenuColumns columns={columns} onNavigate={closeAll} />
        <div className="mt-4 flex flex-col border-t border-ink/10 pt-3">
          <Link href={projectsHref} onClick={closeAll} className="meta-label flex min-h-12 items-center text-ink">
            {projectsLabel}
          </Link>
          <Link href={aboutHref} onClick={closeAll} className="meta-label flex min-h-12 items-center text-ink">
            {aboutLabel}
          </Link>
        </div>
      </div>
      </>
      )}
    </div>
  );
}
