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
     **Reservert**, og aldri et oppdiktet antall ledige.
3. Deploy på nytt. Etter det kan du trykke **Synkroniser kalender nå** på
   `/admin/arrangementer`. Kalenderen hentes ellers på nytt hvert 15. minutt.

`SHOW_CALENDAR` er `false` som standard. Uten bryteren vises ikke widgeten,
selv om feeden har oppdrag.

## Hva som vises

Widgeten har tre faner:

- **Kommende**: oppdrag der sluttdatoen er i dag eller senere, i Europe/Oslo.
  Maks 20, stigende.
- **I år**: offentlige oppdrag i inneværende år som allerede er avsluttet.
- **Tilgjengelighet**: tekst om at Kai setter sammen teamet etter oppdraget,
  og knappen **Sjekk din dato** som går til kontaktskjemaet.

`STATUS:TENTATIVE` i kalenderen, eller linjen `STATUS: pending` i
beskrivelsen, vises som **Reservert**. `STATUS:CANCELLED` vises ikke.
Alt annet vises som **Bekreftet**.

Heldagshendelser bruker Googles eksklusive sluttdato. En hendelse fra 12. til
14. mars lagres i iCal med `DTEND` 15. mars, og vises som 12.–14.

## Valgfrie linjer i beskrivelsen

Vanlige Google-hendelser fungerer uten ekstra felt. Disse linjene kan legges
inn når de trengs:

```
EN: English title
LOCATION_EN: English location
CREW: 2
FOTO: 2
VIDEO: 1
TEAM: KC, TW
STATUS: pending
```

`PHOTO` er det samme som `FOTO`, og `FILM` er det samme som `VIDEO`.
Korttekst som `2 foto, 1 video` eller `2 foto + 1 video` virker også, når de
eksplisitte linjene ikke står der. Uten et oppgitt antall vises ingenting.
Det står aldri «0 foto».

`TEAM: KC, TW` viser initialene. `TEAM: Kai Chen, Tim Werner` blir `KC` og
`TW`, og navnet vises når man holder over initialene.

`CREW` brukes bare sammen med `AGENDA_TEAM_SIZE`. Da viser raden hvor mange
som fortsatt er ledige. Mangler `CREW`, men foto eller video er oppgitt,
brukes summen av dem. Uten begge deler vises status, også når teamstørrelsen
er satt.

## Når feeden mangler

Hvis `AGENDA_ICS_URL` ikke er satt, leser kommende-fanen fortsatt Supabase
`agenda_public`. Fanen **I år** er da tom.

Hvis verken feeden eller Supabase gir rader, returnerer widgeten ingenting.
Den viser ikke «0 arrangementer», og en feil i hentingen gir ikke 500 på
forsiden.

Når `AGENDA_ICS_URL` er satt, leses bare den feeden. En feil der faller ikke
tilbake til Supabase.

## Personvern

Den hemmelige adressen er en hemmelighet. Hvem som helst med lenken kan lese
kalenderen. Den skal ikke inn i klientkoden, i logger eller i admin-visningen.
Admin viser bare om synken er tilkoblet, og hvor mange oppdrag som er lest.
