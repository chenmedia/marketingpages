import Link from "next/link";
import { AI_POLICY_UPDATED, aiPolicyCopy } from "@/lib/ai-policy";
import { contactEmail, privacyPath } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

/*
  Samme oppsett som personvernerklæringen. Teksten ligger i lib/ai-policy.ts.
*/
export default function AiPolicy({ locale }: { locale: Locale }) {
  const copy = aiPolicyCopy[locale];
  const last = copy.sections.length - 1;

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
      <h1 className="display text-4xl sm:text-5xl">{copy.title}</h1>
      <p className="meta-label mt-4 text-smoke">
        {locale === "no" ? "Sist oppdatert" : "Last updated"} {AI_POLICY_UPDATED[locale]}
      </p>

      <div className="mt-14 space-y-12">
        {copy.sections.map((section, index) => (
          <section key={section.heading}>
            <h2 className="display text-2xl">{section.heading}</h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-smoke">
                  {paragraph}
                </p>
              ))}
              {section.listLead ? (
                <p className="text-base leading-relaxed text-smoke">{section.listLead}</p>
              ) : null}
              {section.list ? (
                <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-smoke">
                  {section.list.map((item) => (
                    <li key={item.label}>
                      <strong className="font-medium text-ink">{item.label}</strong> {item.text}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.closing ? (
                <p className="text-base leading-relaxed text-smoke">{section.closing}</p>
              ) : null}
              {index === last ? (
                <p className="text-base leading-relaxed text-smoke">
                  {copy.privacyBefore}
                  <Link
                    href={privacyPath(locale)}
                    className="text-ink underline underline-offset-4"
                  >
                    {copy.privacyLink}
                  </Link>
                  {copy.privacyAfter}
                </p>
              ) : null}
            </div>
          </section>
        ))}

        <section>
          <p className="text-base leading-relaxed text-smoke">
            {copy.company.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a
              href={`mailto:${contactEmail}`}
              className="text-ink underline underline-offset-4"
            >
              {contactEmail}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
