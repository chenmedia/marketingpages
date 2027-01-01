import type { AgendaEvent } from "./types";

/*
  Den offentlige kalenderen viser bare bekreftede oppdrag. Forespurte
  hendelser blir igjen på serveren. Ut går bare antallet, slik at tittel,
  lokale og beskrivelse ikke kan leses i HTML eller i widget-dataene.
*/
export function publicAgendaView(events: AgendaEvent[]): {
  confirmed: AgendaEvent[];
  requestedCount: number;
} {
  const confirmed: AgendaEvent[] = [];
  let requestedCount = 0;
  for (const event of events) {
    if (event.status === "requested") requestedCount += 1;
    else confirmed.push(event);
  }
  return { confirmed, requestedCount };
}
