import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { industryIds } from "@/data/corporate";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.industries" });
  return buildPageMetadata(locale, t("title"), t("description"), "/industries");
}

export default async function IndustriesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.industries");
  const tCommon = await getTranslations("common");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: t("title"), path: "/industries" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
        actions={<ButtonLink href="/contact">{t("contactCta")}</ButtonLink>}
      />

      <section className="section" aria-labelledby="industries-list-title">
        <Container>
          <h2 id="industries-list-title" className="sr-only">
            {t("listLabel")}
          </h2>
          <div className="border-y border-[var(--border-strong)]">
            {industryIds.map((id, index) => (
              <article
                key={id}
                className="grid gap-6 border-b border-[var(--border-subtle)] py-8 lg:grid-cols-[3rem_minmax(13rem,0.6fr)_minmax(0,1.4fr)] lg:gap-10"
              >
                <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-[length:var(--text-h2)] font-semibold">
                    {t(`items.${id}.title`)}
                  </h2>
                  <p className="mt-3 text-[var(--text-secondary)]">
                    {t(`items.${id}.summary`)}
                  </p>
                </div>
                <dl className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="eyebrow">{t("challengeLabel")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`items.${id}.challenges`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t("capabilityLabel")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`items.${id}.capabilities`)}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-[48rem] text-[length:var(--text-small)] text-[var(--text-muted)]">
            {t("disclaimer")}
          </p>
        </Container>
      </section>
    </>
  );
}
