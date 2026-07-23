export const insightCategoryIds = [
  "engineering",
  "artificial-intelligence",
  "cybersecurity",
  "cloud",
  "data",
  "research",
  "academy",
  "company-updates",
] as const;

export type InsightCategoryId = (typeof insightCategoryIds)[number];

export const insightCategories: ReadonlyArray<{
  id: InsightCategoryId;
  labelKey: `categories.${string}`;
}> = insightCategoryIds.map((id) => ({
  id,
  labelKey: `categories.${id}`,
}));

export type InsightArticleKey = `articles.${string}.${string}`;
export type InsightArticleContentKey = `articles.${string}.content.${string}`;

export type InsightAuthor = {
  name: string;
  roleKey?: `authors.${string}.role`;
  url?: string;
};

export type InsightContentBlock =
  | { type: "paragraph"; bodyKey: InsightArticleContentKey }
  | { type: "heading"; headingKey: InsightArticleContentKey }
  | {
      type: "quote";
      bodyKey: InsightArticleContentKey;
      attributionKey?: InsightArticleContentKey;
    }
  | { type: "list"; itemKeys: readonly InsightArticleContentKey[] };

export type PublishedInsightArticle = {
  slug: string;
  categoryId: InsightCategoryId;
  featured: boolean;
  publicationDate: `${number}-${number}-${number}`;
  readingTimeMinutes: number;
  author: InsightAuthor;
  titleKey: InsightArticleKey;
  excerptKey: InsightArticleKey;
  metaTitleKey: InsightArticleKey;
  metaDescriptionKey: InsightArticleKey;
  content: readonly InsightContentBlock[];
  relatedSlugs: readonly string[];
  imageUrl?: string;
};

/**
 * Production source of truth. Drafts and development samples must never be
 * added here; only reviewed, publishable articles belong in this collection.
 */
export const publishedInsightArticles: readonly PublishedInsightArticle[] = [];

export function getPublishedInsightArticle(slug: string) {
  return publishedInsightArticles.find((article) => article.slug === slug);
}

export function getRelatedPublishedInsights(article: PublishedInsightArticle) {
  const related = new Set(article.relatedSlugs);
  return publishedInsightArticles.filter(
    (candidate) => candidate.slug !== article.slug && related.has(candidate.slug),
  );
}
