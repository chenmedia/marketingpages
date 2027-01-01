/*
  Eksempelkalender for Vercel-preview når AGENDA_ICS_URL mangler.
  Titlene følger «Arrangement årstall — Lokale». Adressen er hele
  Google-adressen. Forespurte titler er ekte-lignende, slik at
  forhåndsvisningen kan vise at de ikke kommer ut. Produksjon leser
  aldri denne strengen.
*/
export const PREVIEW_AGENDA_ICS = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Chen Media//preview//NO
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Chen Media preview
X-WR-TIMEZONE:Europe/Oslo
BEGIN:VEVENT
UID:preview-2026-kickoff@chenmedia.no
DTSTART;VALUE=DATE:20260312
DTEND;VALUE=DATE:20260313
SUMMARY:Kick-off vår 2026 — Oslo
LOCATION:Oslo\, Norge
DESCRIPTION:CLIENT: Aktiv
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-2026-conference@chenmedia.no
DTSTART;VALUE=DATE:20260604
DTEND;VALUE=DATE:20260605
SUMMARY:Fagdag juni 2026 — Oslo
LOCATION:Oslo\, Norway
DESCRIPTION:CLIENT: Av-og-til
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-2026-bergen@chenmedia.no
DTSTART;VALUE=DATE:20260916
DTEND;VALUE=DATE:20260917
SUMMARY:Workshop september 2026 — Bergen
LOCATION:Bergen\, Norge
DESCRIPTION:CLIENT: Vestland Media
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-2026-requested@chenmedia.no
DTSTART;VALUE=DATE:20261120
DTEND;VALUE=DATE:20261121
SUMMARY:Hemmelig forespørsel 2026
LOCATION:Trondheim\, Norge
DESCRIPTION:STATUS: pending\\nCLIENT: Skjult kunde
STATUS:TENTATIVE
END:VEVENT
BEGIN:VEVENT
UID:preview-kickoff@chenmedia.no
DTSTART;VALUE=DATE:20270107
DTEND;VALUE=DATE:20270110
SUMMARY:Aktiv kick-off 2027 — Oslo Spektrum
LOCATION:Oslo Spektrum\, Sonja Henies plass 2\, 0185 Oslo\, Norge
DESCRIPTION:TEAM: KC\\nCLIENT: Aktiv
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-requested-conference@chenmedia.no
DTSTART;VALUE=DATE:20270204
DTEND;VALUE=DATE:20270205
SUMMARY:Hemmelig kundekonferanse for Nordlys AS
LOCATION:Oslo Spektrum\\, Sonja Henies plass 2\\, 0185 Oslo\\, Norge
DESCRIPTION:STATUS: requested\\nTEAM: TW\\nCLIENT: Nordlys AS\\nCOUNTRY: Norge
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-alkovett@chenmedia.no
DTSTART;VALUE=DATE:20270308
DTEND;VALUE=DATE:20270310
SUMMARY:Alkovettkonferansen 2027 — Oslo Kongressenter
LOCATION:Oslo Kongressenter\, Youngs gate 21\, 0181 Oslo\, Norway
DESCRIPTION:TEAM: KC, NP\\nCLIENT: Av-og-til
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-requested-launch@chenmedia.no
DTSTART;VALUE=DATE:20270415
DTEND;VALUE=DATE:20270416
SUMMARY:Lansering av hemmelig produkt for Fjordlys
LOCATION:Carrer de Mallorca 1\\, 08001 Barcelona\\, Spain
DESCRIPTION:STATUS: pending\\nCLIENT: Fjordlys
STATUS:TENTATIVE
END:VEVENT
BEGIN:VEVENT
UID:preview-requested-energy@chenmedia.no
DTSTART;VALUE=DATE:20270518
DTEND;VALUE=DATE:20270520
SUMMARY:Energikonferansen 2027 for Statnett
LOCATION:Grieghallen\\, Edvard Griegs plass 1\\, 5015 Bergen\\, Norge
DESCRIPTION:STATUS: forespurt\\nTEAM: KC\\nCLIENT: Statnett
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-conference@chenmedia.no
DTSTART;VALUE=DATE:20270610
DTEND;VALUE=DATE:20270611
SUMMARY:Konferanse 2027 — Oslo
LOCATION:Oslo
DESCRIPTION:TEAM: KC\\nCLIENT: Aktiv
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-spain@chenmedia.no
DTSTART;VALUE=DATE:20270702
DTEND;VALUE=DATE:20270703
SUMMARY:Partnerdag 2027 — Barcelona
LOCATION:Carrer de Mallorca 1\, 08001 Barcelona\, Spain
DESCRIPTION:CLIENT: Iberia Media
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-launch@chenmedia.no
DTSTART;VALUE=DATE:20270819
DTEND;VALUE=DATE:20270820
SUMMARY:Lansering 2027 — Oslo
LOCATION:Oslo\, Norge
DESCRIPTION:CLIENT: Fjordkraft
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:preview-forum@chenmedia.no
DTSTART;VALUE=DATE:20270922
DTEND;VALUE=DATE:20270924
SUMMARY:Oslo Business Forum 2027 — Nova Spektrum
LOCATION:Nova Spektrum\, 2004 Lillestrøm\, Norge
DESCRIPTION:TEAM: KC, TW\\nCLIENT: OBF
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR
`;
