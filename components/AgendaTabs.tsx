"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { AgendaEvent } from "@/lib/agenda/types";
import { chipLabel, shortDate, yearOf } from "@/lib/agenda/date";
import LiveDot from "./LiveDot";

type AgendaCopy = Dictionary["contact"]["agenda"];
type TabId = "upcoming" | "year" | "availability";

const CONTACT_FORM_ID = "kontaktskjema";

export default function AgendaTabs({
  copy,
  locale,
  year,
  teamSize,
  upcoming,
  completed,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  upcoming: AgendaEvent[];
  completed: AgendaEvent[];
}) {
  const [tab, setTab] = useState<TabId>("upcoming");
  const baseId = useId();

  const tabs: { id: TabId; label: string }[] = [
    { id: "upcoming", label: copy.tabUpcoming },
    { id: "year", label: copy.tabYear },
    { id: "availability", label: copy.tabAvailability },
  ];

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = tabs.findIndex((item) => item.id === tab);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + delta + tabs.length) % tabs.length];
    setTab(next.id);
    document.getElementById(`${baseId}-${next.id}`)?.focus();
  }

  return (
    <div
      data-testid="agenda-widget"
      className="rounded-2xl border border-cream/15 bg-cream/5 p-5"
    >
      <div
        role="tablist"
        aria-label={copy.tabsLabel}
        onKeyDown={onTabKey}
        className="mb-4 grid grid-cols-3 gap-1 rounded-full border border-cream/15 bg-ink/40 p-1"
      >
        {tabs.map((item) => {
          const selected = item.id === tab;
          return (
            <button
              key={item.id}
              id={`${baseId}-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setTab(item.id)}
              className={`rounded-full px-1 py-1.5 text-center text-[11px] font-semibold leading-tight transition-colors ${
                selected ? "bg-cream text-ink" : "text-sand hover:text-cream"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-${tab}`}
        aria-labelledby={`${baseId}-${tab}`}
      >
        {tab === "upcoming" && (
          <UpcomingPanel
            copy={copy}
            locale={locale}
            year={year}
            teamSize={teamSize}
            rows={upcoming}
          />
        )}
        {tab === "year" && (
          <YearPanel copy={copy} locale={locale} year={year} rows={completed} />
        )}
        {tab === "availability" && <AvailabilityPanel copy={copy} />}
      </div>
    </div>
  );
}

function UpcomingPanel({
  copy,
  locale,
  year,
  teamSize,
  rows,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  rows: AgendaEvent[];
}) {
  const confirmed = rows.filter((row) => row.status === "confirmed").length;
  const pending = rows.length - confirmed;

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LiveDot />
          <span className="text-[11px] font-bold uppercase tracking-widest text-bone">
            {copy.label} · {year}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {confirmed > 0 && (
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-green-500/25 bg-green-500/15 px-2 py-0.5 text-[10px] font-semibold text-green-400">
              ✓ {confirmed} {copy.confirmedLabel}
            </span>
          )}
          {pending > 0 && (
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-amber-500/25 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
              ◔ {pending} {copy.pendingLabel}
            </span>
          )}
        </div>
      </div>

      <EventList
        copy={copy}
        locale={locale}
        year={year}
        teamSize={teamSize}
        rows={rows}
        empty={copy.emptyLabel}
      />

      <p className="mt-1 border-t border-cream/10 pt-3 text-[11px] leading-relaxed text-sand">
        {copy.autoNote}
      </p>
      {teamSize !== null && (
        <p className="mt-1 text-[11px] leading-relaxed text-sand">
          {copy.note.replace("{team}", String(teamSize))}
        </p>
      )}
    </>
  );
}

function YearPanel({
  copy,
  locale,
  year,
  rows,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  rows: AgendaEvent[];
}) {
  const delivered = rows.filter((row) => row.status === "confirmed").length;

  return (
    <>
      {delivered > 0 && (
        <div className="mb-3">
          <p className="text-3xl font-extrabold leading-none">{delivered}</p>
          <p className="mt-1 text-sm text-sand">
            {(delivered === 1 ? copy.yearCountOne : copy.yearCount)
              .replace("{count}", String(delivered))
              .replace("{year}", String(year))}
          </p>
        </div>
      )}
      <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-bone">
        {copy.yearIntro.replace("{year}", String(year))}
      </p>
      <EventList
        copy={copy}
        locale={locale}
        year={year}
        teamSize={null}
        rows={rows}
        empty={copy.yearEmpty}
        showStatus
      />
    </>
  );
}

function AvailabilityPanel({ copy }: { copy: AgendaCopy }) {
  function checkDate() {
    const form = document.getElementById(CONTACT_FORM_ID);
    if (!form) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
    const field =
      document.getElementById("contact-message") ??
      form.querySelector<HTMLElement>("input:not([type='hidden'])");
    field?.focus({ preventScroll: true });
  }

  return (
    <div className="py-4 text-center">
      <p className="text-lg font-bold leading-tight">{copy.availTitle}</p>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-sand">
        {copy.availBody}
      </p>
      <button
        type="button"
        onClick={checkDate}
        className="mt-5 rounded-full bg-cream px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-bone"
      >
        {copy.availCta}
      </button>
    </div>
  );
}

function EventList({
  copy,
  locale,
  year,
  teamSize,
  rows,
  empty,
  showStatus = false,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  rows: AgendaEvent[];
  empty: string;
  showStatus?: boolean;
}) {
  return (
    <div className="relative">
      <div className="max-h-[236px] divide-y divide-cream/5 overflow-y-auto pr-1.5 [scrollbar-width:thin]">
        {rows.length === 0 ? (
          <p className="py-10 text-center text-sm text-sand">{empty}</p>
        ) : (
          rows.map((row) => (
            <EventRow
              key={row.id}
              copy={copy}
              locale={locale}
              year={year}
              teamSize={teamSize}
              row={row}
              showStatus={showStatus}
            />
          ))
        )}
      </div>
      {rows.length > 0 && (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 right-1.5 h-8 bg-gradient-to-t from-ink to-transparent"
        />
      )}
      {rows.length > 4 && (
        <div aria-hidden className="pointer-events-none absolute bottom-1 right-3 text-[10px] text-sand">
          {copy.scrollHint}
        </div>
      )}
    </div>
  );
}

function EventRow({
  copy,
  locale,
  year,
  teamSize,
  row,
  showStatus,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  row: AgendaEvent;
  showStatus: boolean;
}) {
  const chip = chipLabel(row.starts_on, row.ends_on, locale);
  const title = locale === "no" ? row.title_no : row.title_en || row.title_no;
  const place =
    (locale === "no" ? row.location_no : row.location_en ?? row.location_no) ?? "";
  const eventYear = yearOf(row.starts_on);
  const free =
    teamSize !== null && row.crew !== null
      ? Math.max(0, teamSize - row.crew)
      : null;

  return (
    <div className="flex items-center gap-3 py-2">
      <div
        className="w-11 shrink-0 rounded-lg border border-cream/10 bg-cream/10 py-1 text-center"
        aria-label={`${row.starts_on} til ${row.ends_on}`}
      >
        <div
          className={`font-extrabold leading-none ${
            chip.day.length > 2 ? "text-[13px]" : "text-sm"
          }`}
        >
          {chip.day}
        </div>
        <div className="mt-0.5 text-[9px] uppercase tracking-wider text-sand">
          {chip.month}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-tight">{title}</p>
        <p className="truncate text-xs text-sand">
          {place}
          {chip.spansMonths && ` · ${shortDate(row.ends_on, locale)}`}
          {eventYear !== year && ` · ${eventYear}`}
        </p>
      </div>

      {row.assigned.length > 0 && (
        <span className="inline-flex shrink-0 items-center gap-1">
          {row.assigned.map((person) => (
            <span
              key={person.initials + person.name}
              title={person.name}
              className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-cream text-[9px] font-bold text-ink"
            >
              {person.initials}
            </span>
          ))}
        </span>
      )}

      {free !== null && !showStatus ? (
        <span
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-semibold ${
            free >= 3 ? "text-green-400" : free >= 1 ? "text-amber-400" : "text-sand"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              free >= 3 ? "bg-green-400" : free >= 1 ? "bg-amber-400" : "bg-sand"
            }`}
          />
          {free === 0
            ? copy.fullLabel
            : `${free} ${free === 1 ? copy.freeOneLabel : copy.freeLabel}`}
        </span>
      ) : (
        <span
          className={`shrink-0 whitespace-nowrap text-[11px] font-semibold ${
            row.status === "confirmed" ? "text-green-400" : "text-amber-400"
          }`}
        >
          {row.status === "confirmed" ? copy.statusConfirmed : copy.statusPending}
        </span>
      )}
    </div>
  );
}
