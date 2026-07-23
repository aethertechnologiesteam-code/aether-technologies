import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyPageShell } from "@/components/academy/academy-page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import {
  academyAudiences,
  academyPrograms,
  type AcademyAudienceId,
} from "@/data/academy";

const outcomeIds = ["capability", "evidence", "readiness"] as const;

const nextActionPaths: Record<AcademyAudienceId, string> = {
  highSchoolStudents: "/academy/find-your-path",
  highSchoolGraduates: "/academy/find-your-path",
  universityStudents: "/academy/find-your-path",
  universityGraduates: "/academy/find-your-path",
  professionals: "/academy/professional-training",
  careerChangers: "/academy/find-your-path",
  aetherEmployees: "/academy/employee-development",
  organizations: "/academy/enterprise-training",
};

type AudiencePageProps = {
  locale: string;
  audienceId: AcademyAudienceId;
};

export async function AudiencePage({
  locale,
  audienceId,
}: AudiencePageProps) {
  setRequestLocale(locale);
  const audience = academyAudiences.find((item) => item.id === audienceId);

  if (!audience) return null;

  const program = academyPrograms.find(
    (item) => item.id === audience.recommendedProgramId,
  );
  if (!program) return null;

  const t = await getTranslations(`academy.audiences.${audienceId}`);
  const shared = await getTranslations("academy.shared");
  const tEmployment = await getTranslations("academy.employment");

  return (
    <AcademyPageShell
      locale={locale}
      path={audience.href}
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("intro")}
      actions={
        <ButtonLink href={nextActionPaths[audienceId]}>
          {t("nextAction.cta")}
        </ButtonLink>
      }
    >
      <section className="section" aria-labelledby="audience-fit-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <SectionHeading
              eyebrow={t("who.eyebrow")}
              title={<span id="audience-fit-title">{t("who.title")}</span>}
              description={t("who.body")}
            />
            <dl className="border-y border-[var(--border-strong)]">
              <div className="grid gap-3 border-b border-[var(--border-subtle)] py-6 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{t("startingLevel.title")}</dt>
                <dd>
                  <p className="font-semibold">
                    {shared(`levels.${audience.startingLevel}`)}
                  </p>
                  <p className="mt-2 text-[var(--text-secondary)]">
                    {t("startingLevel.body")}
                  </p>
                </dd>
              </div>
              <div className="grid gap-3 border-b border-[var(--border-subtle)] py-6 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">
                  {t("recommendedFamily.title")}
                </dt>
                <dd>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-semibold">
                      {shared(`programs.${program.id}`)}
                    </p>
                    <StatusPill>{shared(`statuses.${program.status}`)}</StatusPill>
                  </div>
                  <p className="mt-2 text-[var(--text-secondary)]">
                    {t("recommendedFamily.body")}
                  </p>
                </dd>
              </div>
              <div className="grid gap-3 py-6 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{t("commitment.title")}</dt>
                <dd className="text-[var(--text-secondary)]">
                  {t("commitment.body")}
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="outcomes-title">
        <Container>
          <SectionHeading
            eyebrow={t("outcomes.eyebrow")}
            title={<span id="outcomes-title">{t("outcomes.title")}</span>}
            description={t("outcomes.body")}
          />
          <ul className="mt-10 grid gap-px bg-[var(--border-strong)] md:grid-cols-3">
            {outcomeIds.map((id) => (
              <li key={id} className="bg-[var(--background-primary)] p-6">
                <h3 className="font-semibold">
                  {t(`outcomes.items.${id}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`outcomes.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[52rem] border-s-2 border-[var(--border-strong)] ps-5 text-[var(--text-secondary)]">
            {tEmployment("conditional")}
          </p>
        </Container>
      </section>

      <section className="section" aria-labelledby="next-action-title">
        <Container variant="editorial">
          <h2 id="next-action-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("nextAction.title")}
          </h2>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("nextAction.body")}
          </p>
          <ButtonLink className="mt-7" href={nextActionPaths[audienceId]}>
            {t("nextAction.cta")}
          </ButtonLink>
        </Container>
      </section>
    </AcademyPageShell>
  );
}
