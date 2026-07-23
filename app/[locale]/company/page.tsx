import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EditorialMediaSlot } from "@/components/ui/editorial-media-slot";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { companyValueIds } from "@/data/corporate";
import { mediaRegistry } from "@/lib/assets/registry";
import { brandRichTags } from "@/lib/i18n/brand";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

const principleIds = ["security", "discipline", "longTerm", "responsibility"] as const;
const workingModelIds = ["understand", "align", "build", "operate"] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.company" });
  return buildPageMetadata(locale, t("title"), t("description"), "/company");
}

export default async function CompanyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.company");
  const tCommon = await getTranslations("common");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: t("title"), path: "/company" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t.rich("intro", brandRichTags)}
        actions={<ButtonLink href="/contact">{t("contactCta")}</ButtonLink>}
      />

      <section id="mission" className="section scroll-mt-24" aria-labelledby="mission-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <article>
              <p className="eyebrow">{t("mission.eyebrow")}</p>
              <h2 id="mission-title" className="mt-4 text-[length:var(--text-h1)] font-semibold">
                {t("mission.title")}
              </h2>
              <p className="mt-5 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
                {t("mission.body")}
              </p>
            </article>
            <article className="border-s border-[var(--border-strong)] ps-7 lg:ps-10">
              <p className="eyebrow">{t("vision.eyebrow")}</p>
              <h2 className="mt-4 text-[length:var(--text-h1)] font-semibold">
                {t("vision.title")}
              </h2>
              <p className="mt-5 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
                {t("vision.body")}
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="values-title">
        <Container>
          <SectionHeading
            eyebrow={t("values.eyebrow")}
            title={<span id="values-title">{t("values.title")}</span>}
            description={t("values.body")}
          />
          <ol className="mt-12 grid border-y border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-3">
            {companyValueIds.map((id, index) => (
              <li
                key={id}
                className="grid min-h-36 grid-cols-[2rem_1fr] gap-3 border-b border-[var(--border-subtle)] py-6 sm:px-5 sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0"
              >
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold">{t(`values.items.${id}.title`)}</h3>
                  <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                    {t(`values.items.${id}.body`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="principles" className="section scroll-mt-24" aria-labelledby="principles-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow={t("principles.eyebrow")}
                title={<span id="principles-title">{t("principles.title")}</span>}
                description={t("principles.body")}
              />
              <EditorialMediaSlot
                className="mt-10"
                aspectRatio={mediaRegistry.companyAbout.aspectRatio}
                src={mediaRegistry.companyAbout.src}
                objectPosition={mediaRegistry.companyAbout.objectPosition}
                quality={mediaRegistry.companyAbout.quality}
                sizes={mediaRegistry.companyAbout.sizes}
                alt={t("media.alt")}
                caption="none"
              />
            </div>
            <div className="border-y border-[var(--border-strong)]">
              {principleIds.map((id, index) => (
                <article
                  key={id}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-[var(--border-subtle)] py-6"
                >
                  <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold">{t(`principles.items.${id}.title`)}</h3>
                    <p className="mt-2 text-[var(--text-secondary)]">
                      {t(`principles.items.${id}.body`)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="approach-title">
        <Container variant="editorial">
          <h2 id="approach-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("approach.title")}
          </h2>
          <p className="mt-5 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("approach.body")}
          </p>
        </Container>
      </section>

      <section className="section" aria-labelledby="working-model-title">
        <Container>
          <SectionHeading
            eyebrow={t("workingModel.eyebrow")}
            title={<span id="working-model-title">{t("workingModel.title")}</span>}
            description={t("workingModel.body")}
          />
          <ol className="mt-12 grid gap-px bg-[var(--border-strong)] md:grid-cols-4">
            {workingModelIds.map((id, index) => (
              <li key={id} className="bg-[var(--background-primary)] p-6">
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-semibold">{t(`workingModel.items.${id}.title`)}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                  {t(`workingModel.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid gap-10 border-y border-[var(--border-strong)] py-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-[length:var(--text-h1)] font-semibold">
                {t("careers.title")}
              </h2>
              <p className="mt-3 max-w-[44rem] text-[var(--text-secondary)]">
                {t("careers.body")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/careers">{t("careers.cta")}</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                {t("contactCta")}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
