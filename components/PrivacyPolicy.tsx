import { privacyCopy, PRIVACY_POLICY_IS_DRAFT } from "@/lib/privacy";
import { contactEmail, postalAddressLine } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

/*
  Teksten ligger i lib/privacy.ts. Kai har bekreftet den.
  data-privacy-draft settes bare mens PRIVACY_POLICY_IS_DRAFT er true.
*/
export default function PrivacyPolicy({ locale }: { locale: Locale }) {
  const copy = privacyCopy[locale];

  return (
    <article
      data-privacy-draft={PRIVACY_POLICY_IS_DRAFT ? "true" : undefined}
      className="mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20"
    >
      <h1 className="display text-4xl sm:text-5xl">{copy.title}</h1>
      <p className="meta-label mt-4 text-smoke">
        {locale === "no" ? "Sist oppdatert 30.12.2026" : "Last updated 30 December 2026"}
      </p>
      <p className="mt-8 text-base leading-relaxed text-smoke sm:text-lg">{copy.intro}</p>

      <div className="mt-14 space-y-12">
        {copy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="display text-2xl">{section.heading}</h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-smoke">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        <section>
          <h2 className="display text-2xl">{copy.contactHeading}</h2>
          <p className="mt-4 text-base leading-relaxed text-smoke">
            {copy.contactBody}{" "}
            <a href={`mailto:${contactEmail}`} className="text-ink underline underline-offset-4">
              {contactEmail}
            </a>
            .
          </p>
          <p className="mt-3 text-base leading-relaxed text-smoke">{postalAddressLine}</p>
        </section>
      </div>
    </article>
  );
}
