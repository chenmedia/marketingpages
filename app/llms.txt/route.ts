import { siteUrl } from "@/lib/site";

/*
  Kort, faktabasert sammendrag for språkmodeller. Bare opplysninger som
  allerede står på nettstedet. Ingen priser, svartider eller leveringsdager.
*/
export function GET() {
  const origin = siteUrl.origin;
  const body = `# Chen Media

Chen Media AS lager foto og film for bedrifter og arrangementer i Oslo.
Adresse: Østerdalsgata 1B, 0658 Oslo.
Org.nr.: 830 162 232
E-post: kai@chenmedia.no
Chen Media er medlem av Norges Fotografforbund.

## Sider

- Forside: ${origin}/
- Fotografering: ${origin}/fotografering
- Konferanse og messe: ${origin}/fotografering/konferanse-og-messe
- Firmaevent: ${origin}/fotografering/firmaevent
- Musikkfestival: ${origin}/fotografering/musikkfestival
- Bedriftsportrett: ${origin}/fotografering/bedriftsportrett
- Insentivtur og firmatur: ${origin}/fotografering/insentivtur-og-firmatur
- Videoproduksjon: ${origin}/videoproduksjon
- Merkevarefilm: ${origin}/videoproduksjon/merkevarefilm
- Innholdsproduksjon: ${origin}/innholdsproduksjon
- Prosjekter: ${origin}/prosjekter
- AI-policy: ${origin}/ai-policy
- Personvern: ${origin}/personvern

## English

Chen Media AS provides photography and film for businesses and events in Oslo.
Address: Østerdalsgata 1B, 0658 Oslo.
Organisation number: 830 162 232
Email: kai@chenmedia.no
Chen Media is a member of Norges Fotografforbund.

- Home: ${origin}/en
- Photography: ${origin}/en/fotografering
- Conference and trade show: ${origin}/en/fotografering/konferanse-og-messe
- Corporate events: ${origin}/en/fotografering/firmaevent
- Music festival: ${origin}/en/fotografering/musikkfestival
- Corporate portraits: ${origin}/en/fotografering/bedriftsportrett
- Incentive trips and corporate travel: ${origin}/en/fotografering/insentivtur-og-firmatur
- Video production: ${origin}/en/videoproduksjon
- Brand film: ${origin}/en/videoproduksjon/merkevarefilm
- Content production: ${origin}/en/innholdsproduksjon
- Projects: ${origin}/en/prosjekter
- AI policy: ${origin}/en/ai-policy
- Privacy: ${origin}/en/privacy
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
