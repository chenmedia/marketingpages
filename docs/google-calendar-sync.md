# Google Calendar-synk

Den offentlige kalenderen på chenmedia.no kan lese én dedikert Google-kalender
via den hemmelige iCal-adressen. Kai legger oppdragene inn i Google Calendar.
Nettstedet henter feeden, og widgeten oppdateres uten ny publisering.

Bare hendelser fra den kalenderen vises. Den private personlige kalenderen
skal ikke brukes.

## Oppsett

1. I Google Calendar: åpne kalenderen som er godkjent for offentlig visning.
   Gå til **Innstillinger for kalenderen** → **Integrer kalender** og kopier
   **Hemmelig adresse i iCal-format**.
2. I Vercel: **Project → Settings → Environment Variables**.
   - `AGENDA_ICS_URL` = den hemmelige lenken. Merk den **Sensitive**.
   - `SHOW_CALENDAR` = `true`. `NEXT_PUBLIC_SHOW_CALENDAR=true` gjør det samme.
   - `AGENDA_TEAM_SIZE` er valgfri. Uten den viser widgeten **Bekreftet** eller
     **Forespurt**, og aldri et oppdiktet antall ledige.
3. Deploy på nytt. Etter det kan du trykke **Synkroniser kalender nå** på
   `/admin/arrangementer`. Kalenderen hentes ellers på nytt hvert 15. minutt.

`SHOW_CALENDAR` er `false` som standard. Uten bryteren vises ikke widgeten
på produksjon, selv om feeden har oppdrag. Widgeten vises heller ikke når
`AGENDA_ICS_URL` mangler. På Vercel-preview vises kalenderen når feeden er
satt, slik at den ekte kalenderen kan kontrolleres før produksjon slås på.

## Hva som vises

Widgeten har tre faner:

- **Kommende**: oppdrag der sluttdatoen er i dag eller senere, i Europe/Oslo.
  Maks 20, stigende.
- **I år**: offentlige oppdrag i inneværende år som allerede er avsluttet.
- **Tilgjengelighet**: tekst om at Kai setter sammen teamet etter oppdraget,
  og knappen **Sjekk din dato** som går til kontaktskjemaet.

Det finnes to offentlige statuser:

- **Bekreftet** / **Confirmed**: signert avtale. Dette er standard. Ingen
  `STATUS`-linje trengs.
- **Forespurt** / **Requested**: oppdraget står i kalenderen, men avtalen er
  ikke signert. Gjelder forespørsler og tentative bookinger.

`STATUS:TENTATIVE` i kalenderen, eller en av linjene `STATUS: pending`,
`STATUS: requested`, `STATUS: forespurt` eller `STATUS: tentative` i
beskrivelsen, telles som **Forespurt**.
`STATUS:CANCELLED` vises ikke. Alt annet vises som **Bekreftet**.

Listen under **Kommende** viser bare bekreftede oppdrag. Forespurte
hendelser vises ikke som rader. De telles øverst, for eksempel
**✓ 3 bekreftet** og **◔ 2 forespurt**. Tittel, lokale og beskrivelse for et
forespurt oppdrag sendes ikke til nettleseren.

Et oppdrag over flere dager vises som én rad per dag, med samme tittel,
by, team og status. Tellerne og tallflisene teller oppdrag, ikke dager.

Tittelen vises slik den står i kalenderen. Konvensjonen er
**Arrangement årstall — Lokale**, for eksempel `Aktiv kick-off 2027 — Oslo Spektrum`.
Sted-feltet skal ha hele Google-adressen. På nettstedet vises bare byen,
slik som `Oslo` eller `Lillestrøm`. Postnummer foran byen, som
`2004 Lillestrøm` og `08001 Barcelona`, tas bort. Landet vises bare når det
ikke er Norge: `Barcelona, Spania` på norsk og `Barcelona, Spain` på engelsk.
Gateadresse og postnummer sendes ikke til nettleseren.

Heldagshendelser bruker Googles eksklusive sluttdato. En hendelse fra 12. til
14. mars lagres i iCal med `DTEND` 15. mars, og vises som 12.–14.

## Valgfrie linjer i beskrivelsen

Vanlige Google-hendelser fungerer uten ekstra felt. Disse linjene kan legges
inn når de trengs:

```
EN: English title
LOCATION_EN: English location
CREW: 2
TEAM: KC, TW
STATUS: requested
CLIENT: Kundenavn
COUNTRY: Norge
```

Tallflisene over kalenderen telles fra bekreftede oppdrag i inneværende
kalenderår, både avholdte og kommende:

- **Oppdrag i år**: antall bekreftede oppdrag.
- **Kunder i år**: ulike kunder. `CLIENT:` brukes når den finnes. Ellers
  brukes teksten etter siste ` – ` eller ` - ` i tittelen, og ellers hele
  tittelen. Samme navn telles én gang, uavhengig av store og små bokstaver.
- **Land i år**: ulike land. `COUNTRY:` brukes når den finnes. Ellers leses
  landet fra siste ledd i adressen, for eksempel `..., Norge`, `..., Norway`
  eller `..., Spain`. Norge og Norway telles som samme land. Når adressen
  finnes, men landet ikke kan leses, telles oppdraget som Norge.

Kundenavn, adresser og land brukes bare til tellingen. De vises ikke på
flisene. Forespurte oppdrag telles ikke, og adressen deres sendes ikke til
nettleseren. `SHOW_AGENDA_STATS=false` skjuler flisene. `/admin/statistikk`
viser de samme beregnede tallene. Overstyring i `site_stats` brukes ikke.

`TEAM: KC, TW` viser initialene. `TEAM: Kai Chen, Tim Werner` blir `KC` og
`TW`, og navnet vises når man holder over initialene. Uten `TEAM` står raden
uten initialer. Hver initial har en fast farge i `lib/agenda/team-colors.ts`.
`/admin/arrangementer` viser fargeforklaringen. Fotografsiden i admin er
fjernet, og fargene kommer ikke fra Supabase.

`CREW` brukes bare sammen med `AGENDA_TEAM_SIZE`. Da viser raden hvor mange
som fortsatt er ledige. Uten `CREW` vises status, også når teamstørrelsen er
satt.

## Når feeden mangler

Hvis `AGENDA_ICS_URL` ikke er satt, vises ikke kalenderen på nettstedet.
Unntaket er Vercel-preview (`VERCEL_ENV=preview`): der vises en fast
eksempelkalender slik at statusene kan ses før feeden er koblet til.
Når preview har `AGENDA_ICS_URL`, leses den ekte feeden. Eksempelet brukes
ikke da. Produksjon bruker aldri eksempeldata, og viser kalenderen bare når
`SHOW_CALENDAR` er på.
Admin leser den samme iCal-feeden som nettsiden. Supabase-tabellene for
arrangementer brukes ikke lenger.

Hvis verken feeden eller Supabase gir rader, returnerer widgeten ingenting.
Den viser ikke «0 arrangementer», og en feil i hentingen gir ikke 500 på
forsiden.

Når `AGENDA_ICS_URL` er satt, leses bare den feeden. En feil der faller ikke
tilbake til Supabase.

## Personvern

Forespurte oppdrag vises ikke med navn på den offentlige siden. Bare
antallet går ut, slik at det ikke går an å se hvilke jobber som ennå ikke
er avklart.

Den hemmelige adressen er en hemmelighet. Hvem som helst med lenken kan lese
kalenderen. Den skal ikke inn i klientkoden, i logger eller i admin-visningen.
Admin viser bare om synken er tilkoblet, og hvor mange oppdrag som er lest.
