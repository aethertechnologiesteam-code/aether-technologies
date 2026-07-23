import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyMediaSlot } from "@/components/academy/academy-media-slot";
import { LearningJourney } from "@/components/academy/learning-journey";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import {
  academyAudiences,
  academyFaqs,
  academyPrograms,
  academySchools,
  projectTypeIds,
} from "@/data/academy";
import { mediaRegistry } from "@/lib/assets/registry";
import { Link } from "@/lib/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

const valueIds = ["structured", "applied", "supported"] as const;
const appliedModelIds = ["learn", "practice", "build", "reflect"] as const;
const admissionsIds = ["explore", "assess", "apply", "review"] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.academy.home" });
  return buildPageMetadata(locale, t("title"), t("description"), "/academy");
}

export default async function AcademyHomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("academy.home");
  const shared = await getTranslations("academy.shared");
  const common = await getTranslations("common");
  const previewFaqs = academyFaqs.slice(0, 4);

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [
        { name: common("home"), path: "" },
        { name: t("hero.title"), path: "/academy" },
      ])} />

      <header className="section section-academy border-b border-[var(--border-subtle)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow">{t("hero.eyebrow")}</p>
              <h1 className="display-l mt-4 max-w-[14ch]">{t("hero.title")}</h1>
              <p className="mt-5 max-w-[40rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
                {t("hero.intro")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/academy/find-your-path">{t("hero.findPathCta")}</ButtonLink>
                <ButtonLink href="/academy/programs" variant="secondary">
                  {t("hero.programsCta")}
                </ButtonLink>
              </div>
            </div>
            <AcademyMediaSlot
              aspectRatio={mediaRegistry.academyHero.aspectRatio}
              src={mediaRegistry.academyHero.src}
              priority={mediaRegistry.academyHero.priority}
              quality={mediaRegistry.academyHero.quality}
              objectPosition={mediaRegistry.academyHero.objectPosition}
              sizes={mediaRegistry.academyHero.sizes}
              alt={t("hero.media.alt")}
              caption="none"
            />
          </div>
        </Container>
      </header>

      <section className="section" aria-labelledby="value-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <div>
              <p className="eyebrow">{t("value.eyebrow")}</p>
              <h2 id="value-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
                {t("value.title")}
              </h2>
              <p className="mt-4 max-w-[32rem] text-[var(--text-secondary)]">{t("value.body")}</p>
            </div>
            <ol className="border-y border-[var(--border-strong)]">
              {valueIds.map((id, index) => (
                <li key={id} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[var(--border-subtle)] py-6 last:border-b-0">
                  <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold">{t(`value.items.${id}.title`)}</h3>
                    <p className="mt-2 text-[var(--text-secondary)]">{t(`value.items.${id}.body`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section section-warm" aria-labelledby="audiences-title">
        <Container>
          <p className="eyebrow">{t("audiences.eyebrow")}</p>
          <h2 id="audiences-title" className="mt-4 max-w-[28rem] text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
            {t("audiences.title")}
          </h2>
          <ul className="mt-10 grid border-y border-[var(--border-strong)] md:grid-cols-2">
            {academyAudiences.map((audience) => (
              <li key={audience.id} className="border-b border-[var(--border-subtle)] py-6 md:px-7 md:odd:border-e md:odd:ps-0 md:even:pe-0">
                <Link href={audience.href} className="group block">
                  <h3 className="text-[length:var(--text-h3)] font-semibold tracking-[-0.02em]">
                    {shared(`audiences.${audience.id}`)}
                  </h3>
                  <p className="mt-2 text-[var(--text-secondary)]">
                    {t(`audiences.items.${audience.id}`)}
                  </p>
                  <p className="mt-4 text-[length:var(--text-small)] font-semibold text-[var(--accent-primary)] underline-offset-4 group-hover:underline">
                    {shared(`programs.${audience.recommendedProgramId}`)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section" aria-labelledby="journey-title">
        <Container>
          <p className="eyebrow">{t("journey.eyebrow")}</p>
          <h2 id="journey-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
            {t("journey.title")}
          </h2>
          <p className="mt-4 max-w-[40rem] text-[var(--text-secondary)]">{t("journey.body")}</p>
          <LearningJourney />
        </Container>
      </section>

      <section className="section section-mist" aria-labelledby="families-title">
        <Container>
          <h2 id="families-title" className="text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
            {t("families.title")}
          </h2>
          <div className="mt-9 border-y border-[var(--border-strong)]">
            {academyPrograms.map((program) => (
              <Link
                key={program.id}
                href={`/academy/programs/${program.slug}`}
                className="grid gap-3 border-b border-[var(--border-subtle)] py-6 last:border-b-0 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)_auto]"
              >
                <h3 className="font-semibold">{shared(`programs.${program.id}`)}</h3>
                <p className="text-[var(--text-secondary)]">{t(`families.items.${program.id}`)}</p>
                <span className="text-[length:var(--text-small)]">{shared(`statuses.${program.status}`)}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="schools-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]">
            <div>
              <p className="eyebrow">{t("schools.eyebrow")}</p>
              <h2 id="schools-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
                {t("schools.title")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">{t("schools.body")}</p>
              <ButtonLink className="mt-7" href="/academy/schools" variant="secondary">
                {t("schools.cta")}
              </ButtonLink>
            </div>
            <ol className="grid border-y border-[var(--border-strong)] sm:grid-cols-2">
              {academySchools.map((school, index) => (
                <li key={school.id} className="border-b border-[var(--border-subtle)] p-5 sm:odd:border-e">
                  <Link href={`/academy/schools/${school.slug}`}>
                    <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-semibold">{shared(`schools.${school.id}`)}</h3>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section section-academy" aria-labelledby="find-path-title">
        <Container variant="editorial">
          <p className="eyebrow">{t("findPath.eyebrow")}</p>
          <h2 id="find-path-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
            {t("findPath.title")}
          </h2>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("findPath.body")}
          </p>
          <ButtonLink className="mt-7" href="/academy/find-your-path">{t("findPath.cta")}</ButtonLink>
        </Container>
      </section>

      <section className="section" aria-labelledby="applied-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.75fr)] lg:items-end">
            <div>
              <h2 id="applied-title" className="text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
                {t("appliedModel.title")}
              </h2>
              <ol className="mt-9 grid border-y border-[var(--border-strong)] md:grid-cols-4">
                {appliedModelIds.map((id, index) => (
                  <li key={id} className="py-6 md:border-e md:px-6 md:first:ps-0 md:last:border-e-0 md:last:pe-0">
                    <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-semibold">{t(`appliedModel.items.${id}.title`)}</h3>
                    <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                      {t(`appliedModel.items.${id}.body`)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <AcademyMediaSlot
              aspectRatio={mediaRegistry.appliedLearning.aspectRatio}
              src={mediaRegistry.appliedLearning.src}
              quality={mediaRegistry.appliedLearning.quality}
              objectPosition={mediaRegistry.appliedLearning.objectPosition}
              sizes={mediaRegistry.appliedLearning.sizes}
              alt={t("appliedModel.media.alt")}
              caption="none"
            />
          </div>
        </Container>
      </section>

      <section className="section section-warm" aria-labelledby="projects-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow">{t("projects.eyebrow")}</p>
              <h2 id="projects-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
                {t("projects.title")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">{t("projects.body")}</p>
              <ul className="mt-7 border-y border-[var(--border-strong)]">
                {projectTypeIds.map((id) => (
                  <li key={id} className="border-b border-[var(--border-subtle)] py-3 last:border-b-0">
                    {shared(`projectTypes.${id}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-s border-[var(--border-strong)] ps-7 lg:ps-10">
              <p className="eyebrow">{t("mentorship.eyebrow")}</p>
              <h2 className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">{t("mentorship.title")}</h2>
              <p className="mt-4 text-[var(--text-secondary)]">{t("mentorship.body")}</p>
              <AcademyMediaSlot
                className="mt-8"
                aspectRatio={mediaRegistry.mentorship.aspectRatio}
                src={mediaRegistry.mentorship.src}
                quality={mediaRegistry.mentorship.quality}
                objectPosition={mediaRegistry.mentorship.objectPosition}
                sizes={mediaRegistry.mentorship.sizes}
                alt={t("mentorship.media.alt")}
                caption="none"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="readiness-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.75fr)] lg:items-center">
            <div>
              <p className="eyebrow">{t("internshipReadiness.eyebrow")}</p>
              <h2 id="readiness-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
                {t("internshipReadiness.title")}
              </h2>
              <p className="mt-4 max-w-[38rem] text-[var(--text-secondary)]">{t("internshipReadiness.body")}</p>
              <ButtonLink className="mt-7" href="/academy/internships" variant="secondary">
                {t("internshipReadiness.cta")}
              </ButtonLink>
            </div>
            <AcademyMediaSlot
              aspectRatio={mediaRegistry.workplaceReadiness.aspectRatio}
              src={mediaRegistry.workplaceReadiness.src}
              quality={mediaRegistry.workplaceReadiness.quality}
              objectPosition={mediaRegistry.workplaceReadiness.objectPosition}
              sizes={mediaRegistry.workplaceReadiness.sizes}
              alt={t("internshipReadiness.media.alt")}
              caption="none"
            />
          </div>
        </Container>
      </section>

      <section className="section section-mist">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {(["careers", "enterprise", "employment"] as const).map((id) => (
              <article key={id} className="border-t border-[var(--border-strong)] pt-6">
                <p className="eyebrow">{t(`${id}.eyebrow`)}</p>
                <h2 className="mt-4 text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">{t(`${id}.title`)}</h2>
                <p className="mt-3 text-[var(--text-secondary)]">{t(`${id}.body`)}</p>
                {id !== "employment" ? (
                  <ButtonLink
                    className="mt-6"
                    href={id === "careers" ? "/academy/career-services" : "/academy/enterprise-training"}
                    variant="secondary"
                  >
                    {t(`${id}.cta`)}
                  </ButtonLink>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="admissions-title">
        <Container>
          <p className="eyebrow">{t("admissions.eyebrow")}</p>
          <h2 id="admissions-title" className="mt-4 text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">
            {t("admissions.title")}
          </h2>
          <ol className="mt-9 grid border-y border-[var(--border-strong)] md:grid-cols-4">
            {admissionsIds.map((id, index) => (
              <li key={id} className="py-6 md:border-e md:px-6 md:first:ps-0 md:last:border-e-0 md:last:pe-0">
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-semibold">{t(`admissions.items.${id}.title`)}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                  {t(`admissions.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ol>
          <ButtonLink className="mt-7" href="/academy/admissions" variant="secondary">
            {t("admissions.cta")}
          </ButtonLink>
        </Container>
      </section>

      <section className="section section-academy" aria-labelledby="faq-title">
        <Container variant="editorial">
          <h2 id="faq-title" className="text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">{t("faq.title")}</h2>
          <div className="mt-8 border-y border-[var(--border-strong)]">
            {previewFaqs.map((faq) => (
              <details key={faq.id} className="border-b border-[var(--border-subtle)] py-5 last:border-b-0">
                <summary className="cursor-pointer font-semibold">{t(`faq.${faq.questionKey}`)}</summary>
                <p className="mt-3 text-[var(--text-secondary)]">{t(`faq.${faq.answerKey}`)}</p>
              </details>
            ))}
          </div>
          <ButtonLink className="mt-7" href="/academy/faq" variant="secondary">{t("faq.cta")}</ButtonLink>
        </Container>
      </section>

      <section className="section" aria-labelledby="apply-title">
        <Container>
          <div className="grid gap-8 border-y border-[var(--border-strong)] py-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 id="apply-title" className="text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]">{t("apply.title")}</h2>
              <p className="mt-3 max-w-[40rem] text-[var(--text-secondary)]">{t("apply.body")}</p>
            </div>
            <ButtonLink href="/academy/apply">{t("apply.cta")}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
