import { formatAgendaPlace } from "./stats.ts";
import type { AgendaEvent } from "./types";

/*
  Den offentlige kalenderen viser bare bekreftede oppdrag. Forespurte
  hendelser blir igjen på serveren. Ut går bare antallet, slik at tittel,
  lokale og beskrivelse ikke kan leses i HTML eller i widget-dataene.

  Bekreftede rader får bare byen, og landet når det ikke er Norge.
  Gateadresse og postnummer blir på serveren.
*/
export function publicAgendaView(events: AgendaEvent[]): {
  confirmed: AgendaEvent[];
  requestedCount: number;
} {
  const confirmed: AgendaEvent[] = [];
  let requestedCount = 0;
  for (const event of events) {
    if (event.status === "requested") {
      requestedCount += 1;
      continue;
    }
    confirmed.push({
      ...event,
      location_no: formatAgendaPlace(event.location_no, null, "no"),
      location_en: formatAgendaPlace(
        event.location_en || event.location_no,
        null,
        "en"
      ),
    });
  }
  return { confirmed, requestedCount };
}
