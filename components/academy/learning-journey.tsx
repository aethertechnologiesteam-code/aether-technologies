import { getTranslations } from "next-intl/server";
import { learningJourneyStepIds } from "@/data/academy";

type LearningJourneyProps = {
  namespace?: "academy.home.journey" | "academy.learningPaths.journey";
};

export async function LearningJourney({
  namespace = "academy.home.journey",
}: LearningJourneyProps) {
  const t = await getTranslations(namespace);

  return (
    <ol className="journey-rail mt-10 space-y-0 border-y border-[var(--border-strong)]">
      {learningJourneyStepIds.map((id, index) => (
        <li
          key={id}
          className="journey-step grid gap-3 border-b border-[var(--border-subtle)] py-6 last:border-b-0 sm:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.25fr)] sm:gap-6"
        >
          <span className="journey-step__index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold tracking-[-0.015em]">
            {t(`steps.${id}.title`)}
          </h3>
          <p className="max-w-[36rem] text-[var(--text-secondary)]">
            {t(`steps.${id}.body`)}
          </p>
        </li>
      ))}
    </ol>
  );
}
