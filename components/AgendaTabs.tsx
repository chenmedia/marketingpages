"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { AgendaEvent } from "@/lib/agenda/types";
import { chipLabel, shortDate, yearOf } from "@/lib/agenda/date";
import LiveDot from "./LiveDot";
import { teamMarkColor } from "@/lib/agenda/team-colors";

type AgendaCopy = Dictionary["contact"]["agenda"];
type TabId = "upcoming" | "year" | "availability";

const CONTACT_FORM_ID = "kontaktskjema";

export const AGENDA_CARD =
  "h-full rounded-2xl border border-cream/[0.12] bg-ink/80 px-4 py-5 shadow-2xl shadow-black/40 backdrop-blur-md";

export default function AgendaTabs({
  copy,
  locale,
  year,
  teamSize,
  upcoming,
  confirmedCount,
  requestedCount,
  completed,
  completedCount,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  upcoming: AgendaEvent[];
  confirmedCount: number;
  requestedCount: number;
  completed: AgendaEvent[];
  completedCount: number;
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
    <div data-testid="agenda-widget" className={AGENDA_CARD}>
      <div
        role="tablist"
        aria-label={copy.tabsLabel}
        onKeyDown={onTabKey}
        className="mb-4 grid grid-cols-3 gap-1 rounded-full border border-cream/10 bg-cream/[0.06] p-1"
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
              className={`rounded-full px-1 py-1.5 text-center text-[11px] font-semibold leading-tight transition-all duration-200 ${
                selected
                  ? "bg-cream text-ink shadow-sm"
                  : "text-sand hover:text-cream"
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
        className="flex min-h-[22.5rem] flex-col"
      >
        {tab === "upcoming" && (
          <UpcomingPanel
            copy={copy}
            locale={locale}
            year={year}
            teamSize={teamSize}
            rows={upcoming}
            confirmedCount={confirmedCount}
            requestedCount={requestedCount}
          />
        )}
        {tab === "year" && (
          <YearPanel
            copy={copy}
            locale={locale}
            year={year}
            rows={completed}
            eventCount={completedCount}
          />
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
  confirmedCount,
  requestedCount,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  rows: AgendaEvent[];
  confirmedCount: number;
  requestedCount: number;
}) {
  const confirmed = confirmedCount;

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LiveDot />
          <span className="text-[11px] font-bold uppercase tracking-widest text-bone">
            {copy.label} · {year}
          </span>
        </div>
        {(confirmed > 0 || requestedCount > 0) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {confirmed > 0 && (
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-emerald-400/25 bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <span aria-hidden>✓</span>
                {confirmed} {copy.confirmedLabel}
              </span>
            )}
            {requestedCount > 0 && (
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-amber-300/25 bg-amber-300/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                <span aria-hidden>◔</span>
                {requestedCount} {copy.requestedLabel}
              </span>
            )}
          </div>
        )}
      </div>

      <EventList
        copy={copy}
        locale={locale}
        year={year}
        teamSize={teamSize}
        rows={rows}
        empty={copy.emptyLabel}
      />

      <p className="mt-auto border-t border-cream/10 pt-3 text-[11px] leading-relaxed text-sand">
        {teamSize !== null
          ? copy.roomNoteTeam.replace("{team}", String(teamSize))
          : copy.roomNote}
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
  eventCount,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  rows: AgendaEvent[];
  eventCount: number;
}) {
  const delivered = rows.filter((row) => row.status === "confirmed");

  return (
    <>
      {eventCount > 0 && (
        <div className="mb-3 flex items-end gap-3 border-b border-cream/10 pb-3">
          <p className="text-4xl font-extrabold leading-none tabular-nums">
            {eventCount}
          </p>
          <p className="pb-0.5 text-sm leading-snug text-sand">
            {(eventCount === 1 ? copy.yearSummaryOne : copy.yearSummary).replace(
              "{year}",
              String(year)
            )}
          </p>
        </div>
      )}
      <EventList
        copy={copy}
        locale={locale}
        year={year}
        teamSize={null}
        rows={delivered}
        empty={copy.yearEmpty}
        delivered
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
    <div className="flex flex-1 flex-col items-center justify-center px-2 py-4 text-center">
      <p className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-bone">
        <LiveDot />
        {copy.availEyebrow}
      </p>
      <p className="text-xl font-bold leading-tight tracking-tight">{copy.availTitle}</p>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-sand">
        {copy.availBody}
      </p>
      <button
        type="button"
        onClick={checkDate}
        className="group mt-6 inline-flex items-center gap-3 rounded-full bg-cream py-2 pl-5 pr-2 text-sm font-semibold text-ink transition-colors hover:bg-bone"
      >
        {copy.availCta}
        <span
          aria-hidden
          className="flex size-7 items-center justify-center rounded-full bg-ink text-cream transition-transform group-hover:translate-y-0.5"
        >
          <svg viewBox="0 0 16 16" fill="none" className="size-3">
            <path
              d="M8 3v10M8 13l-4-4M8 13l4-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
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
  delivered = false,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  rows: AgendaEvent[];
  empty: string;
  delivered?: boolean;
}) {
  const canScroll = rows.length > 5;

  return (
    <div className="relative">
      <div className="max-h-[340px] overflow-y-auto pr-1.5 [scrollbar-width:thin]">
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
              delivered={delivered}
            />
          ))
        )}
      </div>
      {canScroll && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-5 h-10 bg-gradient-to-t from-ink/80 to-transparent"
          />
          <p
            aria-hidden
            className="mt-1 text-right text-[10px] tracking-wide text-sand/70"
          >
            {copy.scrollHint}
          </p>
        </>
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
  delivered,
}: {
  copy: AgendaCopy;
  locale: Locale;
  year: number;
  teamSize: number | null;
  row: AgendaEvent;
  delivered: boolean;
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
    <div className="rounded-xl px-1 py-2 transition-colors hover:bg-cream/[0.04]">
      <div className="flex items-start gap-3">
        <div
          className="w-12 shrink-0 rounded-lg border border-cream/10 bg-cream/[0.07] py-1 text-center tabular-nums"
          aria-label={row.starts_on}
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
          <p className="line-clamp-2 text-sm font-semibold leading-snug">{title}</p>
          <div className="mt-0.5 flex items-center gap-2">
            <p className="min-w-0 flex-1 truncate text-xs text-sand">
              {place}
              {chip.spansMonths && ` · ${shortDate(row.ends_on, locale)}`}
              {eventYear !== year && ` · ${eventYear}`}
            </p>
            <div className="flex shrink-0 items-center gap-2 sm:hidden">
              <TeamMarks assigned={row.assigned} />
              <RowStatus copy={copy} delivered={delivered} free={free} status={row.status} />
            </div>
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <TeamMarks assigned={row.assigned} />
          <RowStatus copy={copy} delivered={delivered} free={free} status={row.status} />
        </div>
      </div>
    </div>
  );
}

function TeamMarks({
  assigned,
}: {
  assigned: { initials: string; name: string }[];
}) {
  if (assigned.length === 0) return null;
  return (
    <span className="inline-flex shrink-0 items-center -space-x-1">
      {assigned.map((person) => (
        <span
          key={person.initials + person.name}
          title={person.name}
          className="inline-flex size-5 items-center justify-center rounded-full text-[9px] font-bold text-ink ring-1 ring-ink"
          style={{ backgroundColor: teamMarkColor(person.initials) }}
        >
          {person.initials}
        </span>
      ))}
    </span>
  );
}

function RowStatus({
  copy,
  delivered,
  free,
  status,
}: {
  copy: AgendaCopy;
  delivered: boolean;
  free: number | null;
  status: AgendaEvent["status"];
}) {
  if (delivered) return <StatusMark label={copy.statusDelivered} tone="muted" />;
  if (free !== null) {
    return (
      <StatusMark
        label={
          free === 0
            ? copy.fullLabel
            : `${free} ${free === 1 ? copy.freeOneLabel : copy.freeLabel}`
        }
        tone={free >= 3 ? "ok" : free >= 1 ? "wait" : "muted"}
      />
    );
  }
  return (
    <StatusMark
      label={status === "confirmed" ? copy.statusConfirmed : copy.statusRequested}
      tone={status === "confirmed" ? "ok" : "open"}
    />
  );
}

function StatusMark({
  label,
  tone,
}: {
  label: string;
  tone: "ok" | "wait" | "muted" | "open";
}) {
  const dot =
    tone === "ok"
      ? "bg-emerald-300/80"
      : tone === "wait"
        ? "bg-amber-200/80"
        : tone === "open"
          ? "border border-sand/80 bg-transparent"
          : "bg-sand";
  const text = tone === "muted" || tone === "open" ? "text-sand" : "text-bone";

  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-medium ${text}`}>
      <span className={`size-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
