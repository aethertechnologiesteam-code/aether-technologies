import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LearningJourney } from "@/components/academy/learning-journey";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import {
  academyLearningPaths,
  assessmentAreaIds,
  learningLevelIds,
  readinessLabelIds,
} from "@/data/academy";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "meta.academy.learningPaths",
  });
  return buildPageMetadata(locale, t("title"), t("description"), "/academy/learning-paths");
}

export default async function AcademyLearningPathsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("academy.learningPaths");
  const shared = await getTranslations("academy.shared");
  const common = await getTranslations("common");

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [
        { name: common("home"), path: "" },
        { name: shared("academy"), path: "/academy" },
        { name: t("title"), path: "/academy/learning-paths" },
      ])} />
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("intro")} />

      <section className="section section-band" aria-labelledby="illustrative-paths-title">
        <Container>
          <h2 id="illustrative-paths-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("paths.title")}
          </h2>
          <p className="mt-4 max-w-[48rem] text-[var(--text-secondary)]">
            {t("paths.body")}
          </p>
          <ul className="mt-10 grid border-y border-[var(--border-strong)] md:grid-cols-2">
            {academyLearningPaths.map((path) => (
              <li
                key={path.id}
                className="border-b border-[var(--border-subtle)] py-6 md:px-7 md:odd:border-e md:odd:ps-0 md:even:pe-0"
              >
                <h3 className="font-semibold">
                  {shared(`learningPaths.${path.id}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {shared(`learningPaths.${path.id}.description`)}
                </p>
                <p className="mt-4 text-[length:var(--text-small)] text-[var(--text-muted)]">
                  {shared(`programs.${path.programId}`)} ·{" "}
                  {shared(`schools.${path.schoolId}`)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section" aria-labelledby="levels-title">
        <Container>
          <h2 id="levels-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("levels.title")}
          </h2>
          <p className="mt-4 max-w-[44rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("levels.body")}
          </p>
          <ol className="mt-10 border-y border-[var(--border-strong)]">
            {learningLevelIds.map((id, index) => (
              <li
                key={id}
                className="grid gap-3 border-b border-[var(--border-subtle)] py-7 last:border-b-0 sm:grid-cols-[3rem_minmax(0,0.55fr)_minmax(0,1.45fr)] sm:gap-6"
              >
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold">{shared(`levels.${id}`)}</h3>
                <dl className="grid gap-4 text-[length:var(--text-small)] text-[var(--text-secondary)] md:grid-cols-2">
                  {(
                    [
                      "purpose",
                      "competencies",
                      "activities",
                      "assessment",
                      "progression",
                    ] as const
                  ).map((field) => (
                    <div key={field}>
                      <dt className="font-semibold text-[var(--text-primary)]">
                        {t(`levels.labels.${field}`)}
                      </dt>
                      <dd className="mt-1">{t(`levels.items.${id}.${field}`)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="progression-title">
        <Container>
          <h2 id="progression-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("progression.title")}
          </h2>
          <div className="mt-8 grid border-y border-[var(--border-strong)] md:grid-cols-2">
            {(["early", "advanced"] as const).map((stage) => (
              <article key={stage} className="py-7 md:px-8 md:first:border-e md:first:ps-0 md:last:pe-0">
                <p className="eyebrow">{t(`progression.${stage}.ratioLabel`)}</p>
                <h3 className="mt-3 text-[length:var(--text-h2)] font-semibold">
                  {t(`progression.${stage}.title`)}
                </h3>
                <p className="mt-3 text-[var(--text-secondary)]">
                  {t(`progression.${stage}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="journey-title">
        <Container>
          <h2 id="journey-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("journey.title")}
          </h2>
          <p className="mt-4 max-w-[44rem] text-[var(--text-secondary)]">
            {t("journey.body")}
          </p>
          <LearningJourney namespace="academy.learningPaths.journey" />
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="assessment-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="assessment-title" className="text-[length:var(--text-h1)] font-semibold">
                {t("assessment.title")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">{t("assessment.body")}</p>
              <ul className="mt-7 columns-1 border-y border-[var(--border-strong)] py-5 sm:columns-2">
                {assessmentAreaIds.map((id) => (
                  <li key={id} className="break-inside-avoid py-1">
                    {shared(`assessmentAreas.${id}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[length:var(--text-h1)] font-semibold">
                {t("readiness.title")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">{t("readiness.body")}</p>
              <ul className="mt-7 border-y border-[var(--border-strong)]">
                {readinessLabelIds.map((id) => (
                  <li key={id} className="border-b border-[var(--border-subtle)] py-3 last:border-b-0">
                    {shared(`readinessLabels.${id}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
