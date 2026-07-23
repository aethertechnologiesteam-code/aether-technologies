import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";
import type { AcademyProgram } from "@/data/academy";

type ProgramDetailProps = {
  locale: string;
  program: AcademyProgram;
};

export async function ProgramDetail({ locale, program }: ProgramDetailProps) {
  const t = await getTranslations("academy.programDetail");
  const shared = await getTranslations("academy.shared");

  const groups = [
    { id: "audiences", values: program.audienceIds },
    { id: "levels", values: program.levelIds },
    { id: "entryRequirements", values: program.entryRequirementKeys },
    { id: "disciplines", values: program.disciplineKeys },
    { id: "curriculum", values: program.curriculumKeys },
    { id: "skills", values: program.skillKeys },
    { id: "policies", values: program.policyKeys },
  ] as const;

  return (
    <>
      <header className="section border-b border-[var(--border-subtle)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.65fr)] lg:items-end">
            <div>
              <p className="eyebrow">{t("eyebrow")}</p>
              <h1 className="display-l mt-4">
                {t(`items.${program.id}.title`)}
              </h1>
              <p className="mt-5 max-w-[46rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
                {t(`items.${program.id}.intro`)}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/academy/apply">{t("applyCta")}</ButtonLink>
                <ButtonLink href="/academy/programs" variant="secondary">
                  {t("allProgramsCta")}
                </ButtonLink>
              </div>
            </div>
            <dl className="border-y border-[var(--border-strong)]">
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.status")}</dt>
                <dd><StatusPill>{shared(`statuses.${program.status}`)}</StatusPill></dd>
              </div>
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.deadline")}</dt>
                <dd>
                  {program.applicationDeadline
                    ? new Intl.DateTimeFormat(locale, {
                        dateStyle: "long",
                      }).format(new Date(program.applicationDeadline))
                    : shared("states.deadlineUnavailable")}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.tuition")}</dt>
                <dd>{program.tuition ?? shared("states.tuitionUnavailable")}</dd>
              </div>
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.duration")}</dt>
                <dd>
                  {program.durationWeeks === null
                    ? shared("states.durationUnavailable")
                    : t("facts.durationValue", {
                        weeks: program.durationWeeks,
                      })}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.commitment")}</dt>
                <dd>
                  {program.weeklyCommitmentHours === null
                    ? shared("states.commitmentUnavailable")
                    : t("facts.commitmentValue", {
                        hours: program.weeklyCommitmentHours,
                      })}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.language")}</dt>
                <dd>{shared(`languages.${program.languageKey}`)}</dd>
              </div>
              <div className="grid grid-cols-2 gap-5 border-b border-[var(--border-subtle)] py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.delivery")}</dt>
                <dd>
                  <ul className="space-y-1">
                    {program.deliveryModeKeys.map((mode) => (
                      <li key={mode}>{shared(`deliveryModes.${mode}`)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-5 py-4">
                <dt className="text-[var(--text-muted)]">{t("facts.certificate")}</dt>
                <dd>{shared(`certificateTypes.${program.certificateType}`)}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </header>

      <section className="section" aria-labelledby="program-overview-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <div>
              <h2 id="program-overview-title" className="text-[length:var(--text-h1)] font-semibold">
                {t("overview.title")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {t(`items.${program.id}.overview`)}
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

      <section className="section section-band" aria-labelledby="program-support-title">
        <Container>
          <h2 id="program-support-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("support.title")}
          </h2>
          <dl className="mt-10 grid border-y border-[var(--border-strong)] md:grid-cols-2 lg:grid-cols-5">
            {[
              ["projectWork", program.projectWorkKey],
              ["assessment", program.assessmentKey],
              ["mentorship", program.mentorshipKey],
              ["internshipReadiness", program.internshipReadinessKey],
              ["careerSupport", program.careerSupportKey],
            ].map(([field, value]) => (
              <div
                key={field}
                className="border-b border-[var(--border-subtle)] py-6 md:px-5 md:odd:border-e lg:border-e lg:last:border-e-0"
              >
                <dt className="font-semibold">{t(`support.${field}`)}</dt>
                <dd className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                  {shared(`programAttributes.${field}.${value}`)}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <p className="eyebrow">{t("availability.eyebrow")}</p>
          <h2 className="mt-4 text-[length:var(--text-h1)] font-semibold">
            {t("availability.title")}
          </h2>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t(`availability.statuses.${program.status}`)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/academy/apply">{t("applyCta")}</ButtonLink>
            <ButtonLink
              href="/contact?inquiry=academy-admissions"
              variant="secondary"
            >
              {t("requestInfoCta")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
