import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getFormatter,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { ShareControls } from "@/components/insights/share-controls";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import {
  getPublishedInsightArticle,
  getRelatedPublishedInsights,
  publishedInsightArticles,
} from "@/data/insights";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { Link } from "@/lib/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";
import { absoluteUrl } from "@/lib/utilities/cn";

type InsightArticlePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale; slug: string }> {
  return locales.flatMap((locale) =>
    publishedInsightArticles.map((article) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({
  params,
}: InsightArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const article = getPublishedInsightArticle(slug);
  if (!article) notFound();

  const t = await getTranslations({ locale, namespace: "meta.insightArticle" });
  const title = t(article.metaTitleKey);
  const description = t(article.metaDescriptionKey);
  const metadata = buildPageMetadata(
    locale,
    title,
    description,
    `/insights/${article.slug}`,
  );

  return {
    ...metadata,
    authors: [
      {
        name: article.author.name,
        ...(article.author.url ? { url: article.author.url } : {}),
      },
    ],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.publicationDate,
      authors: [article.author.name],
      ...(article.imageUrl ? { images: [article.imageUrl] } : {}),
    },
  };
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const article = getPublishedInsightArticle(slug);
  if (!article) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("pages.insightArticle");
  const tInsights = await getTranslations("pages.insights");
  const tCommon = await getTranslations("common");
  const format = await getFormatter();
  const relatedArticles = getRelatedPublishedInsights(article);
  const articleUrl = absoluteUrl(`/${locale}/insights/${article.slug}`);
  const title = t(article.titleKey);
  const description = t(article.excerptKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: article.publicationDate,
    inLanguage: locale,
    articleSection: tInsights(`categories.${article.categoryId}`),
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Person",
      name: article.author.name,
      ...(article.author.url ? { url: article.author.url } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: "Aether Technologies",
      url: absoluteUrl("/"),
    },
    ...(article.imageUrl ? { image: article.imageUrl } : {}),
  };

  return (
    <>
      <JsonLd
        data={[
          jsonLd,
          breadcrumbSchema(locale, [
            { name: tCommon("home"), path: "" },
            { name: tInsights("title"), path: "/insights" },
            { name: title, path: `/insights/${article.slug}` },
          ]),
        ]}
      />

      <article>
        <header className="section border-b border-[var(--border-subtle)]">
          <Container variant="editorial">
            <Link
              href="/insights"
              className="eyebrow inline-block transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              {t("backToInsights")}
            </Link>
            <p className="eyebrow mt-10">
              {tInsights(`categories.${article.categoryId}`)}
            </p>
            <h1 className="display-l mt-4">{title}</h1>
            <p className="mt-5 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {description}
            </p>

            <dl className="mt-8 grid gap-5 border-y border-[var(--border-strong)] py-5 sm:grid-cols-3">
              <div>
                <dt className="eyebrow">{t("meta.author")}</dt>
                <dd className="mt-2 font-semibold">{article.author.name}</dd>
                {article.author.roleKey ? (
                  <dd className="text-[length:var(--text-small)] text-[var(--text-muted)]">
                    {t(article.author.roleKey)}
                  </dd>
                ) : null}
              </div>
              <div>
                <dt className="eyebrow">{t("meta.published")}</dt>
                <dd className="mt-2 font-semibold">
                  <time dateTime={article.publicationDate}>
                    {format.dateTime(
                      new Date(`${article.publicationDate}T00:00:00Z`),
                      { dateStyle: "long", timeZone: "UTC" },
                    )}
                  </time>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("meta.readingTimeLabel")}</dt>
                <dd className="mt-2 font-semibold">
                  {t("meta.readingTime", {
                    minutes: article.readingTimeMinutes,
                  })}
                </dd>
              </div>
            </dl>
          </Container>
        </header>

        <section className="section">
          <Container variant="editorial">
            <div className="space-y-7">
              {article.content.map((block, index) => {
                switch (block.type) {
                  case "heading":
                    return (
                      <h2
                        key={`${block.headingKey}-${index}`}
                        className="pt-4 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold"
                      >
                        {t(block.headingKey)}
                      </h2>
                    );
                  case "paragraph":
                    return (
                      <p
                        key={`${block.bodyKey}-${index}`}
                        className="text-[length:var(--text-body-lg)] leading-relaxed text-[var(--text-secondary)]"
                      >
                        {t(block.bodyKey)}
                      </p>
                    );
                  case "quote":
                    return (
                      <figure
                        key={`${block.bodyKey}-${index}`}
                        className="border-s-2 border-[var(--border-strong)] py-2 ps-6"
                      >
                        <blockquote className="text-[length:var(--text-body-lg)] font-semibold">
                          {t(block.bodyKey)}
                        </blockquote>
                        {block.attributionKey ? (
                          <figcaption className="mt-3 text-[length:var(--text-small)] text-[var(--text-muted)]">
                            {t(block.attributionKey)}
                          </figcaption>
                        ) : null}
                      </figure>
                    );
                  case "list":
                    return (
                      <ul
                        key={`list-${index}`}
                        className="list-disc space-y-2 ps-6 text-[var(--text-secondary)]"
                      >
                        {block.itemKeys.map((itemKey) => (
                          <li key={itemKey}>{t(itemKey)}</li>
                        ))}
                      </ul>
                    );
                }
              })}
            </div>

            <div className="mt-14 border-t border-[var(--border-strong)] pt-8">
              <ShareControls title={title} url={articleUrl} />
            </div>
          </Container>
        </section>
      </article>

      <aside
        className="section bg-[var(--bg-soft)]"
        aria-labelledby="related-insights-title"
      >
        <Container>
          <h2
            id="related-insights-title"
            className="font-[family-name:var(--font-display)] text-[length:var(--text-h1)] font-semibold"
          >
            {t("related.title")}
          </h2>

          {relatedArticles.length > 0 ? (
            <ul className="mt-8 grid border-y border-[var(--border-strong)] md:grid-cols-2">
              {relatedArticles.map((related) => (
                <li
                  key={related.slug}
                  className="border-b border-[var(--border-subtle)] py-7 md:px-7 md:odd:border-e md:odd:ps-0 md:even:pe-0"
                >
                  <article>
                    <p className="eyebrow">
                      {tInsights(`categories.${related.categoryId}`)}
                    </p>
                    <h3 className="mt-3 text-[length:var(--text-h3)] font-semibold">
                      <Link
                        href={`/insights/${related.slug}`}
                        className="transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                      >
                        {t(related.titleKey)}
                      </Link>
                    </h3>
                    <p className="mt-3 text-[var(--text-secondary)]">
                      {t(related.excerptKey)}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              className="mt-8"
              title={t("related.emptyTitle")}
              description={t("related.emptyDescription")}
            />
          )}
        </Container>
      </aside>
    </>
  );
}
