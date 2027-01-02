import { parseAgendaTeamSize } from "@/lib/agenda/team-size";

export default function SettingsPage() {
  const teamSize = parseAgendaTeamSize(process.env.AGENDA_TEAM_SIZE);

  return (
    <>
      <h1 className="display mb-6 text-3xl">Innstillinger</h1>

      <section className="max-w-lg rounded-xl border border-ink/10 bg-cream p-5">
        <h2 className="meta-label mb-2 text-smoke">Kalender</h2>
        <p className="text-sm text-smoke">
          Teamstørrelse styres av AGENDA_TEAM_SIZE i Vercel, ikke av Supabase.
          {teamSize
            ? ` Nå er den satt til ${teamSize}.`
            : " Den er ikke satt, så kalenderen viser status i stedet for ledige plasser."}
        </p>
        <p className="mt-3 text-sm text-smoke">
          Tabellen app_settings ligger fortsatt i databasen, men brukes ikke.
        </p>
      </section>

      <section className="mt-8 max-w-lg rounded-xl border border-ink/10 bg-cream p-5">
        <h2 className="meta-label mb-2 text-smoke">Nye brukere</h2>
        <p className="text-sm text-smoke">
          Brukere opprettes i Supabase-dashbordet under Authentication → Users →
          Invite user. Selvregistrering er slått av med vilje, så ingen kan lage
          konto selv. En ny bruker får rollen «viewer» og må settes til «admin» i
          profiles-tabellen før den får tilgang hit.
        </p>
      </section>
    </>
  );
}
