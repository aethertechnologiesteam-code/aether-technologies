import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { AcademySchool } from "@/data/academy";
import { academyLearningPaths, academyPrograms } from "@/data/academy";
import { Link } from "@/lib/i18n/navigation";

type SchoolDetailProps = {
  school: AcademySchool;
};

export async function SchoolDetail({ school }: SchoolDetailProps) {
  const t = await getTranslations("academy.schoolDetail");
  const shared = await getTranslations("academy.shared");
  const relatedPrograms = academyPrograms.filter((program) =>
    school.relatedProgramIds.includes(program.id),
  );
  const possiblePaths = academyLearningPaths.filter(
    (path) => path.schoolId === school.id,
  );
  const groups = [
    { id: "disciplines", values: school.disciplineKeys },
    { id: "skills", values: school.skillKeys },
    { id: "projects", values: school.projectKeys },
    { id: "levels", values: school.levelIds },
    { id: "audiences", values: school.audienceIds },
  ] as const;

  return (
    <>
      <header className="section border-b border-[var(--border-subtle)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-1 lg:items-end">
            <div>
              <p className="eyebrow">{t("eyebrow")}</p>
              <h1 className="display-l mt-4">{t(`items.${school.id}.title`)}</h1>
              <p className="mt-5 max-w-[46rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
                {t(`items.${school.id}.intro`)}
              </p>
              <ButtonLink className="mt-7" href="/academy/find-your-path">
                {t("findPathCta")}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </header>

      <section className="section" aria-labelledby="school-overview-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]">
            <div>
              <h2 id="school-overview-title" className="text-[length:var(--text-h1)] font-semibold">
                {t("overview.title")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {t(`items.${school.id}.overview`)}
              </p>
            </div>
            <div className="border-t border-[var(--border-strong)]">
              {groups.map((group) => (
                <section
                  key={group.id}
                  className="grid gap-4 border-b border-[var(--border-subtle)] py-7 sm:grid-cols-[10rem_1fr]"
                >
                  <h3 className="font-semibold">{t(`groups.${group.id}`)}</h3>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[var(--text-secondary)]">
                    {group.values.map((value) => (
                      <li key={value}>{shared(`${group.id}.${value}`)}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {possiblePaths.length > 0 ? (
        <section className="section section-band" aria-labelledby="school-paths-title">
          <Container>
            <h2 id="school-paths-title" className="text-[length:var(--text-h1)] font-semibold">
              {t("possiblePaths.title")}
            </h2>
            <ul className="mt-8 border-y border-[var(--border-strong)]">
              {possiblePaths.map((path) => (
                <li
                  key={path.id}
                  className="grid gap-4 border-b border-[var(--border-subtle)] py-6 last:border-b-0 md:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <div>
                    <h3 className="font-semibold">
                      {shared(`learningPaths.${path.id}.title`)}
                    </h3>
                    <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                      {shared(`learningPaths.${path.id}.description`)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[length:var(--text-small)] text-[var(--text-muted)]">
                    <span>{shared(`levels.${path.startLevel}`)}</span>
                    <span aria-hidden="true" className="inline-block rtl:rotate-180">
                      →
                    </span>
                    <span>{shared(`levels.${path.targetLevel}`)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="section" aria-labelledby="related-programs-title">
        <Container>
          <h2 id="related-programs-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("relatedPrograms.title")}
          </h2>
          <ul className="mt-8 border-y border-[var(--border-strong)]">
            {relatedPrograms.map((program) => (
              <li key={program.id} className="border-b border-[var(--border-subtle)] last:border-b-0">
                <Link
                  href={`/academy/programs/${program.slug}`}
                  className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <span className="text-[length:var(--text-h3)] font-semibold">
                    {shared(`programs.${program.id}`)}
                  </span>
                  <span className="text-[length:var(--text-small)] text-[var(--text-secondary)]">
                    {shared(`statuses.${program.status}`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
