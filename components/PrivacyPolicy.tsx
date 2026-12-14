import { privacyCopy, PRIVACY_POLICY_IS_DRAFT } from "@/lib/privacy";
import { contactEmail } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

/*
  UTKAST. Teksten ligger i lib/privacy.ts og må gjennomgås av Kai før
  lansering. data-privacy-draft gjør utkastet synlig i DOM uten et banner.
*/
export default function PrivacyPolicy({ locale }: { locale: Locale }) {
  const copy = privacyCopy[locale];

  return (
    <article
      data-privacy-draft={PRIVACY_POLICY_IS_DRAFT ? "true" : undefined}
      className="mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20"
    >
      <h1 className="display text-4xl sm:text-5xl">{copy.title}</h1>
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
        </section>
      </div>
    </article>
  );
}
