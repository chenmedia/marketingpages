import { expandAgendaDays } from "./days.ts";
import { partitionAgenda } from "./select.ts";
import { teamMarkColor } from "./team-colors.ts";
import type { AgendaEvent } from "./types.ts";

export type AdminFeedEvent = AgendaEvent & {
  client: string | null;
  country: string | null;
};

export type PublicRole = "listed" | "counted" | "outside";

export type AdminAgendaRow = AdminFeedEvent & {
  day: string;
  role: PublicRole;
  roleLabel: string;
};

const ROLE_LABEL: Record<PublicRole, string> = {
  listed: "Vises på nettsiden",
  counted: "Bare telt",
  outside: "Ikke på nettsiden",
};

/*
  Samme regler som den offentlige widgeten:
  - bekreftede kommende oppdrag blant de 20 første kommende radene vises
  - forespurte kommende oppdrag telles, men navnet går ikke ut
  - bekreftede oppdrag avsluttet tidligere i år vises under I år
  - alt annet i feeden er bare synlig i admin
*/
export function publicRoleFor(
  event: AdminFeedEvent,
  today: string,
  upcomingIds: Set<string>
): PublicRole {
  if (event.ends_on >= today) {
    if (!upcomingIds.has(event.id)) return "outside";
    return event.status === "confirmed" ? "listed" : "counted";
  }
  if (event.ends_on.slice(0, 4) === today.slice(0, 4) && event.status === "confirmed") {
    return "listed";
  }
  return "outside";
}

export function adminAgendaRows(
  events: AdminFeedEvent[],
  today: string
): {
  upcoming: AdminAgendaRow[];
  completedThisYear: AdminAgendaRow[];
  other: AdminAgendaRow[];
  confirmedUpcoming: number;
  requestedUpcoming: number;
} {
  const split = partitionAgenda(events, today);
  const upcomingIds = new Set(split.upcoming.map((event) => event.id));
  const completedIds = new Set(split.completedThisYear.map((event) => event.id));

  const upcomingEvents = split.upcoming.map((event) =>
    withRole(event as AdminFeedEvent, today, upcomingIds)
  );
  const completedEvents = split.completedThisYear.map((event) =>
    withRole(event as AdminFeedEvent, today, upcomingIds)
  );
  const otherEvents = events
    .filter((event) => !upcomingIds.has(event.id) && !completedIds.has(event.id))
    .map((event) => withRole(event, today, upcomingIds));

  return {
    upcoming: expandAdminDays(upcomingEvents, today),
    completedThisYear: expandAdminDays(completedEvents),
    other: expandAdminDays(otherEvents),
    confirmedUpcoming: split.upcoming.filter((event) => event.status === "confirmed").length,
    requestedUpcoming: split.upcoming.filter((event) => event.status === "requested").length,
  };
}

export function teamLegend(events: AdminFeedEvent[]): { initials: string; name: string; color: string }[] {
  const seen = new Map<string, string>();
  for (const event of events) {
    for (const person of event.assigned) {
      const initials = person.initials.trim().toLocaleUpperCase("nb-NO");
      if (!initials || seen.has(initials)) continue;
      seen.set(initials, person.name || initials);
    }
  }
  return [...seen.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "nb"))
    .map(([initials, name]) => ({
      initials,
      name,
      color: teamMarkColor(initials),
    }));
}

function withRole(
  event: AdminFeedEvent,
  today: string,
  upcomingIds: Set<string>
): AdminFeedEvent & { role: PublicRole; roleLabel: string } {
  const role = publicRoleFor(event, today, upcomingIds);
  return { ...event, role, roleLabel: ROLE_LABEL[role] };
}

function expandAdminDays(
  events: (AdminFeedEvent & { role: PublicRole; roleLabel: string })[],
  from?: string
): AdminAgendaRow[] {
  return expandAgendaDays(events, from).map((row) => {
    const source = events.find((event) => row.id.startsWith(`${event.id}#`));
    return {
      ...row,
      client: source?.client ?? null,
      country: source?.country ?? null,
      role: source?.role ?? "outside",
      roleLabel: source?.roleLabel ?? ROLE_LABEL.outside,
      day: row.starts_on,
    };
  });
}
