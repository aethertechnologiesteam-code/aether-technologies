"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { StatusPill } from "@/components/ui/status-pill";
import {
  applications,
  type AppCategory,
  type Application,
} from "@/data/applications";
import { cn } from "@/lib/utilities/cn";

const categories: Array<AppCategory | "all"> = [
  "all",
  "productivity",
  "data",
  "creativity",
  "development",
  "communication",
  "system",
];

export function ApplicationDirectory() {
  const t = useTranslations("applications");
  const tStatus = useTranslations("status");
  const [category, setCategory] = useState<AppCategory | "all">("all");

  function statusLabel(status: Application["status"]) {
    if (status === "concept") return tStatus("concept");
    if (status === "planned") return tStatus("planned");
    return tStatus("vision");
  }

  const filtered = useMemo(
    () =>
      category === "all"
        ? applications
        : applications.filter((app) => app.category === category),
    [category],
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label={t("categoriesLabel")}
      >
        {categories.map((key) => {
          const selected = category === key;
          const label =
            key === "all" ? t("filterAll") : t(`categories.${key}`);
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setCategory(key)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[length:var(--text-small)] font-semibold transition-colors duration-[var(--motion-fast)]",
                selected
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white dark:text-[#06101f]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-soft)]",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <ul className="mt-10 space-y-0">
        {filtered.map((app) => (
          <li
            key={app.id}
            id={app.id}
            className="border-t border-[var(--border)] py-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                  {t(`catalog.${app.id}.name`)}
                </h3>
                <p className="mt-1 text-[length:var(--text-small)] text-[var(--text-muted)]">
                  {t(`categories.${app.category}`)}
                </p>
              </div>
              <StatusPill>{statusLabel(app.status)}</StatusPill>
            </div>
            <dl className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <dt className="eyebrow">{t("labels.purpose")}</dt>
                <dd className="mt-2 text-[var(--text-secondary)]">
                  {t(`catalog.${app.id}.purpose`)}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("labels.experience")}</dt>
                <dd className="mt-2 text-[var(--text-secondary)]">
                  {t(`catalog.${app.id}.primaryExperience`)}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("labels.ai")}</dt>
                <dd className="mt-2 text-[var(--text-secondary)]">
                  {t(`catalog.${app.id}.aiSummary`)}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("labels.controls")}</dt>
                <dd className="mt-2 text-[var(--text-secondary)]">
                  {t(`catalog.${app.id}.proControls`)}
                </dd>
              </div>
              <div className="md:col-span-2">
                <dt className="eyebrow">{t("labels.trust")}</dt>
                <dd className="mt-2 text-[var(--text-secondary)]">
                  {t(`catalog.${app.id}.trustBoundary`)}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
