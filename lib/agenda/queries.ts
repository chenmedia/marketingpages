import "server-only";
import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { todayInOslo } from "./date";
import { normalizeCalendarUrl } from "./feed";
import { parseIcs, type IcsEvent } from "./ics";
import { PREVIEW_AGENDA_ICS } from "./preview-fixture";
import { partitionAgenda } from "./select";
import { agendaStats, formatAgendaPlace, type AgendaStats } from "./stats";
import { parseAgendaTeamSize } from "./team-size";
import type { AgendaData, AgendaError, AgendaEvent } from "./types";
import type { AdminFeedEvent } from "./admin-view";
import { previewCalendarFixtureEnabled } from "@/lib/public-flags";

export const AGENDA_TAG = "agenda";

const ICS_TIMEOUT_MS = 5000;
const ICS_MAX_CHARS = 2_000_000;
const EMPTY_STATS: AgendaStats = { assignments: 0, clients: 0, countries: 0 };

export type AdminAgendaData = {
  source: AgendaData["source"];
  events: AdminFeedEvent[];
  stats: AgendaStats;
  teamSize: number | null;
  error: AgendaError | null;
  connected: boolean;
};

type CachedFeed = {
  source: AgendaData["source"];
  events: AdminFeedEvent[];
  stats: AgendaStats;
  error: AgendaError | null;
};

/*
  Kalenderen leser bare den godkjente iCal-feeden, eller eksempeldata på
  preview når feeden mangler. Supabase-tabellene brukes ikke lenger.
  Kaster aldri. Widgeten står på fem sider, og en feil skal ikke gi 500.
*/
const loadFeed = unstable_cache(
  async (sourceKey: string): Promise<CachedFeed> => {
    if (sourceKey === "none") {
      return { source: "none", events: [], stats: EMPTY_STATS, error: null };
    }

    if (sourceKey === "preview-fixture") {
      const parsed = parseIcs(PREVIEW_AGENDA_ICS);
      return {
        source: "ics",
        events: parsed.map(fromIcs),
        stats: statsFromIcs(parsed, todayInOslo()),
        error: null,
      };
    }

    const url = process.env.AGENDA_ICS_URL?.trim() ?? "";
    const fetched = await readIcsFeed(url);
    return {
      source: "ics",
      events: fetched.events,
      stats: fetched.stats,
      error: fetched.error,
    };
  },
  ["agenda-data-v5"],
  { tags: [AGENDA_TAG], revalidate: 900 }
);

function sourceKey(): string {
  const url = process.env.AGENDA_ICS_URL?.trim() ?? "";
  if (url) return `ics:${hashUrl(url)}`;
  if (previewCalendarFixtureEnabled()) return "preview-fixture";
  return "none";
}

async function readFeed(): Promise<CachedFeed & { teamSize: number | null }> {
  const teamSize = parseAgendaTeamSize(process.env.AGENDA_TEAM_SIZE);
  try {
    const data = await loadFeed(sourceKey());
    return { ...data, teamSize };
  } catch {
    console.error("[agenda] kalenderen kunne ikke leses");
    return {
      source: "none",
      events: [],
      stats: EMPTY_STATS,
      teamSize,
      error: "unavailable",
    };
  }
}

export async function getAgendaData(): Promise<AgendaData> {
  const data = await readFeed();
  const split = partitionAgenda(data.events, todayInOslo());
  return {
    source: data.source,
    upcoming: split.upcoming,
    completedThisYear: split.completedThisYear,
    stats: data.stats,
    teamSize: data.teamSize,
    error: data.error,
  };
}

/** Admin ser hele feeden, også forespurte navn. Bare bak requireAdmin(). */
export async function getAdminAgendaData(): Promise<AdminAgendaData> {
  const data = await readFeed();
  return {
    source: data.source,
    events: data.events,
    stats: data.stats,
    teamSize: data.teamSize,
    error: data.error,
    connected: Boolean(process.env.AGENDA_ICS_URL?.trim()),
  };
}

async function readIcsFeed(
  rawUrl: string
): Promise<{ events: AdminFeedEvent[]; stats: AgendaStats; error: AgendaError | null }> {
  const url = normalizeCalendarUrl(rawUrl);
  if (!url) return { events: [], stats: EMPTY_STATS, error: "invalid-url" };

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(ICS_TIMEOUT_MS),
      cache: "no-store",
      redirect: "follow",
      headers: { Accept: "text/calendar, text/plain;q=0.9, */*;q=0.8" },
    });
    if (!response.ok) return { events: [], stats: EMPTY_STATS, error: "http" };

    const length = Number(response.headers.get("content-length") ?? "0");
    if (Number.isFinite(length) && length > ICS_MAX_CHARS) {
      return { events: [], stats: EMPTY_STATS, error: "parse" };
    }

    const text = await response.text();
    if (text.length > ICS_MAX_CHARS) return { events: [], stats: EMPTY_STATS, error: "parse" };
    if (!text.includes("BEGIN:VCALENDAR")) return { events: [], stats: EMPTY_STATS, error: "parse" };

    const parsed = parseIcs(text);
    return {
      events: parsed.map(fromIcs),
      stats: statsFromIcs(parsed, todayInOslo()),
      error: null,
    };
  } catch (error) {
    const name = error instanceof Error ? error.name : "";
    if (name === "TimeoutError" || name === "AbortError") {
      return { events: [], stats: EMPTY_STATS, error: "timeout" };
    }
    // Ikke logg meldingen. fetch kan legge den hemmelige adressen i teksten.
    console.error("[agenda] iCal-hentingen feilet");
    return { events: [], stats: EMPTY_STATS, error: "unavailable" };
  }
}

function statsFromIcs(events: IcsEvent[], today: string): AgendaStats {
  return agendaStats(
    events.map((event) => ({
      status: event.status,
      startsOn: event.startsOn,
      endsOn: event.endsOn,
      title: event.summary,
      location: event.location,
      client: event.client,
      country: event.country,
    })),
    today
  );
}

function fromIcs(event: IcsEvent): AdminFeedEvent {
  return {
    id: `${event.uid}#${event.startsOn}`,
    starts_on: event.startsOn,
    ends_on: event.endsOn,
    title_no: event.summary,
    title_en: event.titleEn ?? event.summary,
    location_no: formatAgendaPlace(event.location, event.country, "no"),
    location_en: formatAgendaPlace(event.locationEn || event.location, event.country, "en"),
    status: event.status,
    crew: event.crew,
    assigned: event.assigned,
    client: event.client,
    country: event.country,
  };
}

function hashUrl(url: string): string {
  return createHash("sha256").update(url).digest("hex").slice(0, 16);
}

export type { AgendaEvent };
