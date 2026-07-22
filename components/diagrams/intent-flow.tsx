"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utilities/cn";

export type IntentStep = {
  id: string;
  title: string;
  body: string;
};

type IntentFlowProps = {
  steps: IntentStep[];
};

export function IntentFlow({ steps }: IntentFlowProps) {
  const t = useTranslations("common");
  const [active, setActive] = useState(0);
  const current = steps[active] ?? steps[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <ol className="space-y-2" aria-label={t("intentFlowSteps")}>
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-current={selected ? "step" : undefined}
                className={cn(
                  "flex w-full items-start gap-3 border-s-2 px-4 py-3 text-start transition-colors duration-[var(--motion-fast)]",
                  selected
                    ? "border-[var(--accent)] bg-[var(--bg-elevated)]"
                    : "border-transparent hover:bg-[var(--bg-elevated)]/70",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 font-[family-name:var(--font-mono)] text-[length:var(--text-caption)]",
                    selected ? "text-[var(--accent)]" : "text-[var(--text-muted)]",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-[family-name:var(--font-display)] text-[length:var(--text-h3)] tracking-[-0.02em]",
                    selected ? "text-[var(--text)]" : "text-[var(--text-secondary)]",
                  )}
                >
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div
        className="surface p-6 sm:p-8"
        role="region"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="eyebrow">
          {t("stepOf", {
            current: String(active + 1).padStart(2, "0"),
            total: String(steps.length).padStart(2, "0"),
          })}
        </p>
        <h3 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
          {current.title}
        </h3>
        <p className="mt-4 max-w-[36rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
          {current.body}
        </p>
        <div className="mt-8 flex gap-2" aria-hidden="true">
          {steps.map((step, index) => (
            <span
              key={step.id}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors duration-[var(--motion-standard)]",
                index <= active ? "bg-[var(--accent)]" : "bg-[var(--border)]",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
