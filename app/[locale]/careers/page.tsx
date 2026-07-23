import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  careerFieldIds,
  hiringStepIds,
  jobs,
} from "@/data/corporate";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

const cultureIds = ["craft", "collaboration", "learning", "responsibility"] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.careers" });
  return buildPageMetadata(locale, t("title"), t("description"), "/careers");
}

export default async function CareersPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.careers");
  const tCommon = await getTranslations("common");
  const publishedJobs = jobs.filter((job) => job.published);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: t("title"), path: "/careers" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
        actions={
          <ButtonLink href="#open-opportunities">{t("viewOpenings")}</ButtonLink>
        }
      />

      <section className="section" aria-labelledby="culture-title">
        <Container>
          <SectionHeading
            eyebrow={t("culture.eyebrow")}
            title={<span id="culture-title">{t("culture.title")}</span>}
            description={t("culture.body")}
          />
          <div className="mt-12 grid border-y border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-4">
            {cultureIds.map((id, index) => (
              <article
                key={id}
                className="border-b border-[var(--border-subtle)] py-7 sm:px-6 sm:odd:border-e lg:border-e lg:first:ps-0 lg:last:border-e-0 lg:last:pe-0"
              >
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-semibold">{t(`culture.items.${id}.title`)}</h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`culture.items.${id}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="fields-title">
        <Container>
          <SectionHeading
            eyebrow={t("fields.eyebrow")}
            title={<span id="fields-title">{t("fields.title")}</span>}
            description={t("fields.body")}
          />
          <ul className="mt-12 grid border-y border-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-3">
            {careerFieldIds.map((id) => (
              <li
                key={id}
                className="border-b border-[var(--border-subtle)] py-5 font-semibold sm:px-5 sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0"
              >
                {t(`fields.items.${id}`)}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section" aria-labelledby="hiring-title">
        <Container>
          <SectionHeading
            eyebrow={t("hiring.eyebrow")}
            title={<span id="hiring-title">{t("hiring.title")}</span>}
            description={t("hiring.body")}
          />
          <ol className="mt-12 grid gap-px bg-[var(--border-strong)] md:grid-cols-5">
            {hiringStepIds.map((id, index) => (
              <li key={id} className="bg-[var(--background-primary)] p-6">
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-semibold">{t(`hiring.items.${id}.title`)}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                  {t(`hiring.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="early-careers-title">
        <Container>
          <SectionHeading
            eyebrow={t("earlyCareers.eyebrow")}
            title={<span id="early-careers-title">{t("earlyCareers.title")}</span>}
            description={t("earlyCareers.body")}
          />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <article className="border-t border-[var(--border-strong)] pt-6">
              <h3 className="text-[length:var(--text-h3)] font-semibold">
                {t("earlyCareers.internships.title")}
              </h3>
              <p className="mt-3 text-[var(--text-secondary)]">
                {t("earlyCareers.internships.body")}
              </p>
            </article>
            <article className="border-t border-[var(--border-strong)] pt-6">
              <h3 className="text-[length:var(--text-h3)] font-semibold">
                {t("earlyCareers.graduates.title")}
              </h3>
              <p className="mt-3 text-[var(--text-secondary)]">
                {t("earlyCareers.graduates.body")}
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section
        id="open-opportunities"
        className="section scroll-mt-24"
        aria-labelledby="openings-title"
      >
        <Container>
          <SectionHeading
            eyebrow={t("openings.eyebrow")}
            title={<span id="openings-title">{t("openings.title")}</span>}
            description={t("openings.body")}
          />
          <div className="mt-10">
            {publishedJobs.length === 0 ? (
              <EmptyState
                title={t("openings.emptyTitle")}
                description={t("openings.emptyBody")}
              />
            ) : null}
          </div>
        </Container>
      </section>

      <section className="section-tight border-y border-[var(--border-subtle)]">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <article>
              <h2 className="text-[length:var(--text-h3)] font-semibold">
                {t("equalOpportunity.title")}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">
                {t("equalOpportunity.body")}
              </p>
            </article>
            <article>
              <h2 className="text-[length:var(--text-h3)] font-semibold">
                {t("candidatePrivacy.title")}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">
                {t("candidatePrivacy.body")}
              </p>
              <ButtonLink href="/candidate-privacy" variant="secondary" className="mt-5">
                {t("candidatePrivacy.cta")}
              </ButtonLink>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
