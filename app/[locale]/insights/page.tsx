import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { InsightExplorer } from "@/components/insights/insight-explorer";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { publishedInsightArticles } from "@/data/insights";
import { isLocale } from "@/lib/i18n/config";
import { Link } from "@/lib/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type InsightsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: InsightsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = await getTranslations({ locale, namespace: "meta.insights" });
  return buildPageMetadata(locale, t("title"), t("description"), "/insights");
}

export default async function InsightsPage({ params }: InsightsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("pages.insights");
  const tArticle = await getTranslations("pages.insightArticle");
  const tCommon = await getTranslations("common");
  const featuredArticle = publishedInsightArticles.find((article) => article.featured);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: t("title"), path: "/insights" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="section" aria-label={t("featured.title")}>
        <Container variant="editorial">
          <SectionHeading
            eyebrow={t("featured.eyebrow")}
            title={t("featured.title")}
            description={t("featured.description")}
          />

          {featuredArticle ? (
            <article className="mt-10 border-y border-[var(--border-strong)] py-8">
              <p className="eyebrow">
                {t(`categories.${featuredArticle.categoryId}`)}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold">
                <Link
                  href={`/insights/${featuredArticle.slug}`}
                  className="transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                >
                  {tArticle(featuredArticle.titleKey)}
                </Link>
              </h3>
              <p className="mt-4 max-w-[44rem] text-[var(--text-secondary)]">
                {tArticle(featuredArticle.excerptKey)}
              </p>
            </article>
          ) : (
            <EmptyState
              className="mt-10"
              title={t("featured.emptyTitle")}
              description={t("featured.emptyDescription")}
            />
          )}
        </Container>
      </section>

      <section
        className="section bg-[var(--bg-soft)]"
        aria-label={t("library.title")}
      >
        <Container>
          <SectionHeading
            eyebrow={t("library.eyebrow")}
            title={t("library.title")}
            description={t("library.description")}
          />
          <div className="mt-10">
            <InsightExplorer articles={publishedInsightArticles} />
          </div>
        </Container>
      </section>
    </>
  );
}
