import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyMediaSlot } from "@/components/academy/academy-media-slot";
import { AcademyPageShell } from "@/components/academy/academy-page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import {
  academyPrograms,
  admissionStatusIds,
  internshipFormatIds,
} from "@/data/academy";
import { mediaRegistry } from "@/lib/assets/registry";

export type SupportingPageId =
  | "internships"
  | "employeeDevelopment"
  | "professionalTraining"
  | "enterpriseTraining"
  | "careerServices"
  | "admissions";

const pagePaths: Record<SupportingPageId, string> = {
  internships: "/academy/internships",
  employeeDevelopment: "/academy/employee-development",
  professionalTraining: "/academy/professional-training",
  enterpriseTraining: "/academy/enterprise-training",
  careerServices: "/academy/career-services",
  admissions: "/academy/admissions",
};

const primaryActionPaths: Record<SupportingPageId, string> = {
  internships: "/academy/find-your-path",
  employeeDevelopment: "/academy/aether-employees",
  professionalTraining: "/academy/find-your-path",
  enterpriseTraining: "/contact?inquiry=enterprise-training",
  careerServices: "/academy/find-your-path",
  admissions: "/academy/apply",
};

const internshipDetailIds = [
  "eligibility",
  "supervision",
  "commitment",
  "projectStructure",
  "evaluation",
  "certificate",
  "nextSteps",
] as const;

const employeeTopicIds = [
  "onboarding",
  "culture",
  "securityPrivacy",
  "engineeringStandards",
  "documentation",
  "technicalGrowth",
  "leadership",
  "mentorship",
  "internalMobility",
] as const;

const professionalTopicIds = [
  "upskilling",
  "careerTransition",
  "advancedSpecialization",
  "shortIntensive",
] as const;

const enterpriseTopicIds = [
  "capabilityAssessment",
  "customCurriculum",
  "instructorLed",
  "hybridDelivery",
  "appliedWorkshops",
  "reporting",
  "followUp",
] as const;

const deliveryIds = ["inPerson", "liveOnline", "hybrid", "customOnSite"] as const;

const careerServiceIds = [
  "cv",
  "portfolio",
  "linkedin",
  "technicalInterviews",
  "behavioralInterviews",
  "presentation",
  "professionalCommunication",
  "technicalEnglish",
  "talentNetwork",
  "referrals",
  "continuedMentorship",
] as const;

const careerOutcomeIds = [
  "aetherConsideration",
  "talentNetwork",
  "partnerReferral",
  "continuedDevelopment",
] as const;

const admissionStepIds = [
  "explore",
  "findPath",
  "apply",
  "assessment",
  "orientation",
  "decision",
  "requirements",
] as const;

const assessmentComponentIds = [
  "application",
  "levelAssessment",
  "problemSolving",
  "technicalEnglish",
  "interview",
  "availability",
  "goals",
] as const;

type SupportingPageProps = {
  locale: string;
  pageId: SupportingPageId;
};

function NumberedCards({
  ids,
  t,
}: {
  ids: readonly string[];
  t: (key: string) => string;
}) {
  return (
    <ol className="mt-10 grid gap-px bg-[var(--border-strong)] md:grid-cols-2">
      {ids.map((id, index) => (
        <li key={id} className="bg-[var(--background-primary)] p-6">
          <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 font-semibold">{t(`items.${id}.title`)}</h3>
          <p className="mt-2 text-[var(--text-secondary)]">
            {t(`items.${id}.body`)}
          </p>
        </li>
      ))}
    </ol>
  );
}

export async function AcademySupportingPage({
  locale,
  pageId,
}: SupportingPageProps) {
  setRequestLocale(locale);
  const t = await getTranslations(`academy.supporting.${pageId}`);

  return (
    <AcademyPageShell
      locale={locale}
      path={pagePaths[pageId]}
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("intro")}
      actions={
        <ButtonLink href={primaryActionPaths[pageId]}>
          {t("primaryCta")}
        </ButtonLink>
      }
    >
      {pageId === "internships" ? <InternshipsContent /> : null}
      {pageId === "employeeDevelopment" ? <EmployeeContent /> : null}
      {pageId === "professionalTraining" ? (
        <ProfessionalContent pageId={pageId} topicIds={professionalTopicIds} />
      ) : null}
      {pageId === "enterpriseTraining" ? (
        <ProfessionalContent pageId={pageId} topicIds={enterpriseTopicIds} />
      ) : null}
      {pageId === "careerServices" ? <CareerServicesContent /> : null}
      {pageId === "admissions" ? <AdmissionsContent /> : null}
    </AcademyPageShell>
  );
}

async function InternshipsContent() {
  const t = await getTranslations("academy.supporting.internships");
  const shared = await getTranslations("academy.shared");
  const tEmployment = await getTranslations("academy.employment");
  const program = academyPrograms.find((item) => item.id === "internship");

  if (!program) return null;

  return (
    <>
      <section className="section" aria-labelledby="internship-details-title">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionHeading
              eyebrow={t("details.eyebrow")}
              title={
                <span id="internship-details-title">{t("details.title")}</span>
              }
              description={t("details.body")}
            />
            <StatusPill>{shared(`statuses.${program.status}`)}</StatusPill>
          </div>
          <div className="mt-10 grid gap-px bg-[var(--border-strong)] md:grid-cols-2">
            {internshipDetailIds.map((id) => (
              <article key={id} className="bg-[var(--background-primary)] p-6">
                <h3 className="font-semibold">
                  {t(`details.items.${id}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`details.items.${id}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="disciplines-title">
        <Container>
          <SectionHeading
            eyebrow={t("disciplines.eyebrow")}
            title={<span id="disciplines-title">{t("disciplines.title")}</span>}
            description={t("disciplines.body")}
          />
          <ul className="mt-8 flex flex-wrap gap-3">
            {program.disciplineKeys.map((id) => (
              <li
                key={id}
                className="border border-[var(--border-strong)] bg-[var(--background-primary)] px-4 py-3 font-semibold"
              >
                {shared(`disciplines.${id}`)}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section" aria-labelledby="formats-title">
        <Container>
          <SectionHeading
            eyebrow={t("formats.eyebrow")}
            title={<span id="formats-title">{t("formats.title")}</span>}
            description={t("formats.body")}
          />
          <ul className="mt-10 grid gap-px bg-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-3">
            {internshipFormatIds.map((id) => (
              <li key={id} className="bg-[var(--background-primary)] p-6">
                <h3 className="font-semibold">{t(`formats.items.${id}.title`)}</h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`formats.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[52rem] border-s-2 border-[var(--border-strong)] ps-5 text-[var(--text-secondary)]">
            {t("availability")}
          </p>
          <p className="mt-4 max-w-[52rem] text-[var(--text-secondary)]">
            {tEmployment("conditional")}
          </p>
        </Container>
      </section>
    </>
  );
}

async function EmployeeContent() {
  const t = await getTranslations("academy.supporting.employeeDevelopment");

  return (
    <>
      <section className="section" aria-labelledby="employee-topics-title">
        <Container>
          <SectionHeading
            eyebrow={t("topics.eyebrow")}
            title={<span id="employee-topics-title">{t("topics.title")}</span>}
            description={t("topics.body")}
          />
          <NumberedCards ids={employeeTopicIds} t={(key) => t(`topics.${key}`)} />
        </Container>
      </section>
      <section className="section section-band" aria-labelledby="boundaries-title">
        <Container variant="editorial">
          <h2 id="boundaries-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("boundaries.title")}
          </h2>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("boundaries.body")}
          </p>
        </Container>
      </section>
    </>
  );
}

async function ProfessionalContent({
  pageId,
  topicIds,
}: {
  pageId: "professionalTraining" | "enterpriseTraining";
  topicIds: readonly string[];
}) {
  const t = await getTranslations(`academy.supporting.${pageId}`);

  return (
    <>
      <section className="section" aria-labelledby={`${pageId}-topics-title`}>
        <Container>
          <SectionHeading
            eyebrow={t("topics.eyebrow")}
            title={
              <span id={`${pageId}-topics-title`}>{t("topics.title")}</span>
            }
            description={t("topics.body")}
          />
          <NumberedCards ids={topicIds} t={(key) => t(`topics.${key}`)} />
        </Container>
      </section>
      <section className="section section-band" aria-labelledby={`${pageId}-delivery-title`}>
        <Container>
          <SectionHeading
            eyebrow={t("delivery.eyebrow")}
            title={
              <span id={`${pageId}-delivery-title`}>{t("delivery.title")}</span>
            }
            description={t("delivery.body")}
          />
          <ul className="mt-10 grid gap-px bg-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-4">
            {deliveryIds.map((id) => (
              <li key={id} className="bg-[var(--background-primary)] p-6">
                <h3 className="font-semibold">
                  {t(`delivery.items.${id}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`delivery.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[52rem] text-[var(--text-secondary)]">
            {t("delivery.locationNote")}
          </p>
        </Container>
      </section>
    </>
  );
}

async function CareerServicesContent() {
  const t = await getTranslations("academy.supporting.careerServices");
  const tEmployment = await getTranslations("academy.employment");

  return (
    <>
      <section className="section" aria-labelledby="services-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.8fr)] lg:items-end">
            <SectionHeading
              eyebrow={t("services.eyebrow")}
              title={<span id="services-title">{t("services.title")}</span>}
              description={t("services.body")}
            />
            <AcademyMediaSlot
              aspectRatio={mediaRegistry.careerServices.aspectRatio}
              src={mediaRegistry.careerServices.src}
              quality={mediaRegistry.careerServices.quality}
              objectPosition={mediaRegistry.careerServices.objectPosition}
              sizes={mediaRegistry.careerServices.sizes}
              alt={t("media.alt")}
              caption="none"
            />
          </div>
          <NumberedCards ids={careerServiceIds} t={(key) => t(`services.${key}`)} />
        </Container>
      </section>
      <section className="section section-band" aria-labelledby="career-outcomes-title">
        <Container>
          <SectionHeading
            eyebrow={t("outcomes.eyebrow")}
            title={<span id="career-outcomes-title">{t("outcomes.title")}</span>}
            description={t("outcomes.body")}
          />
          <NumberedCards ids={careerOutcomeIds} t={(key) => t(`outcomes.${key}`)} />
          <p className="mt-8 max-w-[52rem] border-s-2 border-[var(--border-strong)] ps-5 text-[var(--text-secondary)]">
            {tEmployment("conditional")}
          </p>
          <p className="mt-4 max-w-[52rem] text-[var(--text-secondary)]">
            {t("partnerNote")}
          </p>
        </Container>
      </section>
    </>
  );
}

async function AdmissionsContent() {
  const t = await getTranslations("academy.supporting.admissions");
  const shared = await getTranslations("academy.shared");

  return (
    <>
      <section className="section" aria-labelledby="admission-process-title">
        <Container>
          <SectionHeading
            eyebrow={t("process.eyebrow")}
            title={<span id="admission-process-title">{t("process.title")}</span>}
            description={t("process.body")}
          />
          <NumberedCards ids={admissionStepIds} t={(key) => t(`process.${key}`)} />
        </Container>
      </section>
      <section className="section section-band" aria-labelledby="assessment-title">
        <Container>
          <SectionHeading
            eyebrow={t("assessment.eyebrow")}
            title={<span id="assessment-title">{t("assessment.title")}</span>}
            description={t("assessment.body")}
          />
          <NumberedCards
            ids={assessmentComponentIds}
            t={(key) => t(`assessment.${key}`)}
          />
        </Container>
      </section>
      <section className="section" aria-labelledby="admission-statuses-title">
        <Container>
          <SectionHeading
            eyebrow={t("statuses.eyebrow")}
            title={
              <span id="admission-statuses-title">{t("statuses.title")}</span>
            }
            description={t("statuses.body")}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {admissionStatusIds.map((id) => (
              <li key={id} className="border border-[var(--border-strong)] p-6">
                <StatusPill>{shared(`statuses.${id}`)}</StatusPill>
                <p className="mt-4 text-[var(--text-secondary)]">
                  {t(`statuses.items.${id}`)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[52rem] border-s-2 border-[var(--border-strong)] ps-5 text-[var(--text-secondary)]">
            {t("availability")}
          </p>
        </Container>
      </section>
    </>
  );
}
