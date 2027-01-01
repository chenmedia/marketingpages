import type { Locale } from "./i18n";

/** Ledetekst og meldingsfelt på en tjenesteside, på begge språk. */
export type EnquiryPrompt = {
  heading: Record<Locale, string>;
  message: Record<Locale, string>;
  hint: Record<Locale, string>;
  placeholder: Record<Locale, string>;
};

export function enquiryFormFields(prompt: EnquiryPrompt, locale: Locale) {
  return {
    message: prompt.message[locale],
    messageHint: prompt.hint[locale],
    messagePh: prompt.placeholder[locale],
  };
}
