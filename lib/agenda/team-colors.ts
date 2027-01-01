/*
  Faste farger for kjente initialer. Ukjente initialer får en fast farge
  fra paletten, slik at samme initialer alltid ser like ut.
  Bakgrunnene er lyse nok til at mørk tekst klarer WCAG AA.
*/

const KNOWN: Record<string, string> = {
  KC: "#f3e6c4",
  NP: "#d5e4d0",
  TW: "#ddd4ef",
};

const PALETTE = [
  "#f3e6c4",
  "#d5e4d0",
  "#ddd4ef",
  "#f0d5cc",
  "#d3e3ef",
  "#efe3c8",
  "#e4dcc8",
  "#d8e6e2",
] as const;

export function teamMarkColor(initials: string): string {
  const key = initials.trim().toLocaleUpperCase("nb-NO");
  if (KNOWN[key]) return KNOWN[key];
  let hash = 0;
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return PALETTE[hash % PALETTE.length] ?? PALETTE[0];
}
