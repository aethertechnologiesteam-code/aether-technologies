import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { capabilities } from "@/data/corporate";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";
import { Link } from "@/lib/i18n/navigation";

type PageProps = { params: Promise<{ locale: string }> };

const overviewItems = [
  ...capabilities.map(({ id, href }) => ({ id, href })),
  { id: "researchDevelopment", href: "/research" },
] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.whatWeDo" });
  return buildPageMetadata(locale, t("title"), t("description"), "/what-we-do");
}

export default async function WhatWeDoPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.whatWeDo");
  const tCommon = await getTranslations("common");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: t("title"), path: "/what-we-do" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
        actions={<ButtonLink href="/contact">{t("contactCta")}</ButtonLink>}
      />

      <section className="section" aria-labelledby="capability-overview-title">
        <Container>
          <SectionHeading
            eyebrow={t("overview.eyebrow")}
            title={<span id="capability-overview-title">{t("overview.title")}</span>}
            description={t("overview.body")}
          />
          <div className="mt-14 border-y border-[var(--border-strong)]">
            {overviewItems.map(({ id, href }, index) => (
              <article
                key={id}
                className="grid gap-6 border-b border-[var(--border-subtle)] py-8 lg:grid-cols-[3rem_minmax(13rem,0.7fr)_minmax(0,1.3fr)] lg:gap-10"
              >
                <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-[length:var(--text-h2)] font-semibold">
                    {t(`items.${id}.title`)}
                  </h2>
                  <p className="mt-3 text-[var(--text-secondary)]">
                    {t(`items.${id}.description`)}
                  </p>
                  <Link
                    href={href}
                    className="mt-5 inline-block font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    {tCommon("learnMore")}
                  </Link>
                </div>
                <dl className="grid gap-5 sm:grid-cols-3">
                  {(["problems", "services", "principles"] as const).map((field) => (
                    <div key={field}>
                      <dt className="eyebrow">{t(`labels.${field}`)}</dt>
                      <dd className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                        {t(`items.${id}.${field}`)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="delivery-principles-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <SectionHeading
              eyebrow={t("delivery.eyebrow")}
              title={<span id="delivery-principles-title">{t("delivery.title")}</span>}
              description={t("delivery.body")}
            />
            <ol className="grid gap-px bg-[var(--border-subtle)] sm:grid-cols-2">
              {(["context", "security", "quality", "operation"] as const).map(
                (key, index) => (
                  <li key={key} className="bg-[var(--background-secondary)] p-6">
                    <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-semibold">
                      {t(`delivery.items.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-[var(--text-secondary)]">
                      {t(`delivery.items.${key}.body`)}
                    </p>
                  </li>
                ),
              )}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial" className="text-center">
          <h2 className="text-[length:var(--text-h1)] font-semibold">
            {t("finalCta.title")}
          </h2>
          <p className="mt-4 text-[var(--text-secondary)]">{t("finalCta.body")}</p>
          <ButtonLink href="/contact" className="mt-8">
            {t("contactCta")}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
