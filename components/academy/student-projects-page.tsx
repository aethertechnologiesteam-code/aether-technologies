import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyPageShell } from "@/components/academy/academy-page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { academyProjects, type AcademyProject } from "@/data/academy";
import type { Locale } from "@/lib/i18n/config";

type StudentProjectsPageProps = {
  locale: string;
};

function ProjectCard({
  locale,
  project,
  labels,
  sharedLabels,
}: {
  locale: string;
  project: AcademyProject;
  labels: (key: string, values?: Record<string, string | number>) => string;
  sharedLabels: (key: string) => string;
}) {
  const content = project.content[locale as Locale];
  const completionDate = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
  }).format(new Date(project.completionDate));

  return (
    <article className="border-y border-[var(--border-strong)] py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.4fr)]">
        <div>
          <p className="eyebrow">
            {labels("card.attribution", { team: project.teamAttribution })}
          </p>
          <h2 className="mt-3 text-[length:var(--text-h1)] font-semibold">
            {content.title}
          </h2>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {content.summary}
          </p>
        </div>
        <dl className="space-y-4 text-[length:var(--text-small)]">
          <div>
            <dt className="font-semibold">{labels("card.discipline")}</dt>
            <dd className="text-[var(--text-secondary)]">
              {sharedLabels(`schools.${project.discipline}`)}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">{labels("card.program")}</dt>
            <dd className="text-[var(--text-secondary)]">
              {sharedLabels(`programs.${project.program}`)}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">{labels("card.completed")}</dt>
            <dd className="text-[var(--text-secondary)]">{completionDate}</dd>
          </div>
          <div>
            <dt className="font-semibold">{labels("card.privacy")}</dt>
            <dd className="text-[var(--text-secondary)]">
              {labels(`privacyStatuses.${project.privacyStatus}`)}
            </dd>
          </div>
          {project.supervisor ? (
            <div>
              <dt className="font-semibold">{labels("card.supervisor")}</dt>
              <dd className="text-[var(--text-secondary)]">
                {project.supervisor}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {(["problem", "process", "outcome"] as const).map((field) => (
          <section key={field}>
            <h3 className="font-semibold">{labels(`card.${field}`)}</h3>
            <p className="mt-2 text-[var(--text-secondary)]">{content[field]}</p>
          </section>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">{labels("card.technologies")}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="border border-[var(--border-strong)] px-3 py-2 text-[length:var(--text-small)]"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>

      {project.gallery.length > 0 ? (
        <div className="mt-8">
          <h3 className="font-semibold">{labels("card.gallery")}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {project.gallery.map((asset, index) => (
              <li key={asset}>
                <a
                  href={asset}
                  className="block border border-[var(--border-strong)] p-4 underline-offset-4 hover:underline"
                >
                  {labels("card.galleryItem", { number: index + 1 })}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.repositoryUrl || project.demoUrl ? (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.repositoryUrl ? (
            <a className="btn btn-secondary" href={project.repositoryUrl}>
              {labels("card.repository")}
            </a>
          ) : null}
          {project.demoUrl ? (
            <a className="btn btn-secondary" href={project.demoUrl}>
              {labels("card.demo")}
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export async function StudentProjectsPage({
  locale,
}: StudentProjectsPageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("academy.studentProjects");
  const shared = await getTranslations("academy.shared");

  return (
    <AcademyPageShell
      locale={locale}
      path="/academy/student-projects"
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("intro")}
      actions={
        <ButtonLink href="/academy/programs">{t("programsCta")}</ButtonLink>
      }
    >
      <section className="section" aria-labelledby="showcase-title">
        <Container>
          <h2 id="showcase-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("showcase.title")}
          </h2>
          <p className="mt-4 max-w-[48rem] text-[var(--text-secondary)]">
            {t("showcase.body")}
          </p>
          {academyProjects.length === 0 ? (
            <EmptyState
              className="mt-10"
              title={t("empty.title")}
              description={t("empty.body")}
              action={
                <ButtonLink href="/academy/programs" variant="secondary">
                  {t("empty.cta")}
                </ButtonLink>
              }
            />
          ) : (
            <div className="mt-10">
              {academyProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  locale={locale}
                  project={project}
                  labels={(key, values) => t(key, values)}
                  sharedLabels={(key) => shared(key)}
                />
              ))}
            </div>
          )}
        </Container>
      </section>
    </AcademyPageShell>
  );
}
