"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { EmptyState } from "@/components/ui/empty-state";
import {
  insightCategories,
  type InsightCategoryId,
  type PublishedInsightArticle,
} from "@/data/insights";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";

type CategorySelection = "all" | InsightCategoryId;

type InsightExplorerProps = {
  articles: readonly PublishedInsightArticle[];
};

export function InsightExplorer({ articles }: InsightExplorerProps) {
  const t = useTranslations("pages.insights");
  const tArticle = useTranslations("pages.insightArticle");
  const format = useFormatter();
  const [category, setCategory] = useState<CategorySelection>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLocaleLowerCase();

    return articles.filter((article) => {
      if (category !== "all" && article.categoryId !== category) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        tArticle(article.titleKey),
        tArticle(article.excerptKey),
        t(`categories.${article.categoryId}`),
        article.author.name,
      ]
        .join(" ")
        .toLocaleLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [articles, category, deferredQuery, t, tArticle]);

  const hasActiveFilter = category !== "all" || query.trim().length > 0;

  return (
    <div>
      <div className="border-y border-[var(--border-strong)] py-6">
        <label
          htmlFor="insights-search"
          className="block text-[length:var(--text-small)] font-semibold"
        >
          {t("search.label")}
        </label>
        <input
          id="insights-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("search.placeholder")}
          className="mt-2 w-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        />

        <fieldset className="mt-6">
          <legend className="text-[length:var(--text-small)] font-semibold">
            {t("filters.legend")}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            <FilterButton
              selected={category === "all"}
              onClick={() => setCategory("all")}
            >
              {t("filters.all")}
            </FilterButton>
            {insightCategories.map((item) => (
              <FilterButton
                key={item.id}
                selected={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {t(item.labelKey)}
              </FilterButton>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {t("results.count", { count: filteredArticles.length })}
      </p>

      {filteredArticles.length > 0 ? (
        <ul className="grid border-b border-[var(--border-strong)] md:grid-cols-2">
          {filteredArticles.map((article) => (
            <li
              key={article.slug}
              className="border-b border-[var(--border-subtle)] py-8 md:px-7 md:odd:border-e md:odd:ps-0 md:even:pe-0"
            >
              <article>
                <p className="eyebrow">{t(`categories.${article.categoryId}`)}</p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {tArticle(article.titleKey)}
                  </Link>
                </h3>
                <p className="mt-3 text-[var(--text-secondary)]">
                  {tArticle(article.excerptKey)}
                </p>
                <p className="mt-5 text-[length:var(--text-small)] text-[var(--text-muted)]">
                  {article.author.name}
                  <span aria-hidden="true"> · </span>
                  <time dateTime={article.publicationDate}>
                    {format.dateTime(new Date(`${article.publicationDate}T00:00:00Z`), {
                      dateStyle: "medium",
                      timeZone: "UTC",
                    })}
                  </time>
                  <span aria-hidden="true"> · </span>
                  {t("article.readingTime", { minutes: article.readingTimeMinutes })}
                </p>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          className="mt-10"
          title={t(
            hasActiveFilter ? "results.filteredEmptyTitle" : "results.emptyTitle",
          )}
          description={t(
            hasActiveFilter
              ? "results.filteredEmptyDescription"
              : "results.emptyDescription",
          )}
          action={
            hasActiveFilter ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
              >
                {t("filters.clear")}
              </button>
            ) : undefined
          }
        />
      )}
    </div>
  );
}

type FilterButtonProps = {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
};

function FilterButton({ selected, onClick, children }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "border px-3 py-2 text-[length:var(--text-small)] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
        selected
          ? "border-[var(--border-strong)] bg-[var(--text)] text-[var(--bg)]"
          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]",
      )}
    >
      {children}
    </button>
  );
}
