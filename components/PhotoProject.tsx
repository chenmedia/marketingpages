import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import {
  projectImages,
  projectSlot,
  type PhotoProject as Project,
} from "@/lib/photography";
import type { ProjectImage } from "@/lib/photography-images";
import PlaceholderImage from "./PlaceholderImage";

/*
  Ett prosjekt: stort coverbilde, navn og kontekst, og galleriet under.

  Bildene vises i sitt eget format, så ingen hoder eller ansikter kuttes.
  Stående cover får en stående flate. Galleriet er rader med lik høyde, der
  bredden følger formatet til hvert bilde.

  «reverse» speiler oppsettet på store skjermer, så en kategori med tre
  prosjekter ikke blir tre like blokker etter hverandre.
*/
const ratioOf = (image: ProjectImage) => image.width / image.height;

/** Deler galleriet i rader. Inntil fire bilder blir én rad, ellers tre og tre. */
function rowsOf<T>(items: T[]): T[][] {
  if (items.length <= 4) return [items];
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 3) rows.push(items.slice(i, i + 3));
  return rows;
}

export default function PhotoProject({
  project,
  locale,
  kind,
  reverse = false,
}: {
  project: Project;
  locale: Locale;
  /** Liten etikett over navnet, typisk kategorien */
  kind?: string;
  reverse?: boolean;
}) {
  const images = projectImages(project);
  const gallery = images.slice(1).map((image, i) => ({ image, n: i + 2 }));
  const portraitCover = images[0] ? ratioOf(images[0]) < 1 : false;
  const columns = portraitCover
    ? reverse
      ? "sm:grid-cols-[1.3fr_1fr] sm:[&>*:first-child]:order-2"
      : "sm:grid-cols-[1fr_1.3fr]"
    : reverse
      ? "lg:grid-cols-[1fr_1.6fr] lg:[&>*:first-child]:order-2"
      : "lg:grid-cols-[1.6fr_1fr]";
  const label = `${project.client}: ${project.project[locale]}`;

  return (
    <article id={project.id} className="min-w-0 scroll-mt-24">
      <div
        className={`grid items-end gap-6 lg:gap-10 ${columns}`}
      >
        <PlaceholderImage
          slot={projectSlot(project, 1)}
          locale={locale}
          label={label}
          sizes={
            portraitCover
              ? "(max-width: 640px) 100vw, 45vw"
              : "(max-width: 1024px) 100vw, 60vw"
          }
          className={`w-full rounded-lg ${portraitCover ? "aspect-[2/3]" : "aspect-[3/2]"}`}
        />
        <div className="min-w-0 space-y-3 lg:pb-2">
          {kind && (
            <p className="meta-label [overflow-wrap:anywhere] text-smoke">{kind}</p>
          )}
          <h2 className="display text-2xl [overflow-wrap:anywhere] sm:text-3xl">
            {project.client}
          </h2>
          <p className="display text-lg text-smoke [overflow-wrap:anywhere]">
            {project.project[locale]}
          </p>
          <p className="max-w-md text-base leading-relaxed text-smoke">
            {project.context[locale]}
          </p>
          {project.credit && (
            <p className="meta-label text-smoke">{project.credit[locale]}</p>
          )}
        </div>
      </div>

      {gallery.length > 0 && (
        <div className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
          {rowsOf(gallery).map((row) => {
            const sum = row.reduce((total, { image }) => total + ratioOf(image), 0);
            return (
              <ul
                key={row[0].n}
                /* Taket på bredden holder raden under 30rem høy når den har få bilder */
                style={{ "--row-max": `${(sum * 30).toFixed(1)}rem` } as CSSProperties}
                className="flex flex-wrap gap-3 sm:max-w-[var(--row-max)] sm:flex-nowrap sm:gap-4"
              >
                {row.map(({ image, n }) => {
                  const ratio = ratioOf(image);
                  return (
                    <li
                      key={n}
                      /* På mobil brytes raden, og hvert bilde er minst 9rem høyt */
                      style={
                        {
                          flexGrow: ratio,
                          aspectRatio: ratio,
                          "--basis": `${(ratio * 9).toFixed(2)}rem`,
                        } as CSSProperties
                      }
                      className="min-w-0 shrink basis-[var(--basis)] sm:basis-0"
                    >
                      <PlaceholderImage
                        slot={projectSlot(project, n)}
                        locale={locale}
                        label={label}
                        sizes={`(max-width: 640px) 100vw, ${Math.ceil((ratio / sum) * 90)}vw`}
                        className="h-full w-full rounded-md"
                      />
                    </li>
                  );
                })}
              </ul>
            );
          })}
        </div>
      )}
    </article>
  );
}
