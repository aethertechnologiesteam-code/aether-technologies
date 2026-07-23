"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import {
  applicationOptionIds,
  schoolIds,
  type AcademySchoolId,
} from "@/data/academy";
import {
  desiredDurationIds,
  internshipInterestIds,
  primaryGoalIds,
  recommendAcademyPath,
  type AcademyRecommendation,
  type AcademyRecommendationAnswers,
} from "@/lib/academy/recommendation";

type Answers = Partial<AcademyRecommendationAnswers>;

const steps = [
  ["educationalStage", "experienceLevel", "primaryGoal"],
  ["weeklyAvailability", "learningMode", "fieldsOfInterest"],
  ["desiredDuration", "internshipInterest", "technicalEnglishConfidence"],
] as const;

const optionIds = {
  educationalStage: applicationOptionIds.educationalStages,
  experienceLevel: applicationOptionIds.experienceLevels,
  primaryGoal: primaryGoalIds,
  weeklyAvailability: applicationOptionIds.weeklyAvailability,
  learningMode: applicationOptionIds.learningModes,
  fieldsOfInterest: schoolIds,
  desiredDuration: desiredDurationIds,
  internshipInterest: internshipInterestIds,
  technicalEnglishConfidence: applicationOptionIds.englishConfidence,
} as const;

type QuestionId = keyof typeof optionIds;

function isStepComplete(step: number, answers: Answers) {
  return steps[step].every((question) => {
    const value = answers[question];
    return Array.isArray(value) ? value.length > 0 : Boolean(value);
  });
}

export function FindYourPath() {
  const t = useTranslations("academy.findYourPath");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [recommendation, setRecommendation] =
    useState<AcademyRecommendation | null>(null);
  const [statusKey, setStatusKey] = useState("status.started");
  const [showValidation, setShowValidation] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step, recommendation]);

  function choose(question: QuestionId, value: string) {
    setShowValidation(false);
    setAnswers((current) => ({ ...current, [question]: value }));
  }

  function toggleField(field: AcademySchoolId) {
    setShowValidation(false);
    setAnswers((current) => {
      const selected = current.fieldsOfInterest ?? [];
      return {
        ...current,
        fieldsOfInterest: selected.includes(field)
          ? selected.filter((id) => id !== field)
          : [...selected, field],
      };
    });
  }

  function advance() {
    if (!isStepComplete(step, answers)) {
      setStatusKey("status.incomplete");
      setShowValidation(true);
      headingRef.current?.focus();
      return;
    }
    setShowValidation(false);
    setStep((current) => current + 1);
    setStatusKey("status.stepChanged");
  }

  function finish() {
    if (!isStepComplete(step, answers)) {
      setStatusKey("status.incomplete");
      setShowValidation(true);
      headingRef.current?.focus();
      return;
    }
    const result = recommendAcademyPath(
      answers as AcademyRecommendationAnswers,
    );
    setRecommendation(result);
    setStatusKey("status.completed");
  }

  function restart() {
    setAnswers({});
    setRecommendation(null);
    setStep(0);
    setStatusKey("status.restarted");
    setShowValidation(false);
  }

  if (recommendation) {
    const completedAnswers = answers as AcademyRecommendationAnswers;
    const reasonValues = {
      educationalStage: t(
        `questions.educationalStage.options.${completedAnswers.educationalStage}`,
      ),
      primaryGoal: t(
        `questions.primaryGoal.options.${completedAnswers.primaryGoal}`,
      ),
      experienceLevel: t(
        `questions.experienceLevel.options.${completedAnswers.experienceLevel}`,
      ),
      fieldInterest: completedAnswers.fieldsOfInterest
        .map((field) => t(`questions.fieldsOfInterest.options.${field}`))
        .join(t("results.listSeparator")),
      availability: t(
        `questions.weeklyAvailability.options.${completedAnswers.weeklyAvailability}`,
      ),
      duration: t(
        `questions.desiredDuration.options.${completedAnswers.desiredDuration}`,
      ),
      internshipInterest: t(
        `questions.internshipInterest.options.${completedAnswers.internshipInterest}`,
      ),
      technicalEnglish: t(
        `questions.technicalEnglishConfidence.options.${completedAnswers.technicalEnglishConfidence}`,
      ),
    } as const;
    const resultItems = [
      ["programFamily", recommendation.programFamily],
      ["startingLevel", recommendation.startingLevel],
      ["school", recommendation.school],
      [
        "indicativeTrack",
        `${recommendation.school}.${recommendation.indicativeTrack}`,
      ],
      ["projectStage", recommendation.projectStage],
      ["readinessStage", recommendation.readinessStage],
      ["learningMode", recommendation.learningMode],
      ["weeklyAvailability", recommendation.weeklyAvailability],
      ["desiredDuration", recommendation.desiredDuration],
    ] as const;

    return (
      <div className="print:py-0">
        <p className="sr-only" role="status" aria-live="polite">
          {t(statusKey)}
        </p>
        <article aria-labelledby="path-result-title">
          <p className="eyebrow">{t("results.eyebrow")}</p>
          <h2
            id="path-result-title"
            ref={headingRef}
            tabIndex={-1}
            className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold outline-none"
          >
            {t("results.title")}
          </h2>
          <p className="mt-4 max-w-[48rem] text-[var(--text-secondary)]">
            {t("results.intro")}
          </p>

          <dl className="mt-8 grid border-y border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-3">
            {resultItems.map(([id, value]) => (
              <div
                key={id}
                className="border-b border-[var(--border-subtle)] py-5 sm:px-5"
              >
                <dt className="text-[length:var(--text-small)] text-[var(--text-muted)]">
                  {t(`results.labels.${id}`)}
                </dt>
                <dd className="mt-2 font-semibold">
                  {t(`results.values.${id}.${value}`)}
                </dd>
              </div>
            ))}
          </dl>

          <section className="mt-10" aria-labelledby="path-reasons-title">
            <h3
              id="path-reasons-title"
              className="text-[length:var(--text-h3)] font-semibold"
            >
              {t("results.reasonsTitle")}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {recommendation.reasons.map((reason) => (
                <li
                  key={reason}
                  className="border-s-2 border-[var(--accent-primary)] ps-4 text-[var(--text-secondary)]"
                >
                  {t(`results.reasons.${reason}`, {
                    value: reasonValues[reason],
                  })}
                </li>
              ))}
            </ul>
          </section>

          <aside className="mt-10 border border-[var(--border-strong)] bg-[var(--background-secondary)] p-5">
            <h3 className="font-semibold">{t("disclaimer.title")}</h3>
            <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
              {t("disclaimer.body")}
            </p>
          </aside>

          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            <button type="button" className="btn btn-primary" onClick={restart}>
              {t("actions.restart")}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.print()}
            >
              {t("actions.print")}
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (step === steps.length - 1) finish();
        else advance();
      }}
    >
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {t(statusKey)}
      </p>
      <div className="mb-8">
        <p className="text-[length:var(--text-small)] font-semibold text-[var(--text-secondary)]">
          {t("progress", { current: step + 1, total: steps.length })}
        </p>
        <div
          className="mt-3 h-1 bg-[var(--background-tertiary)]"
          role="progressbar"
          aria-label={t("progressLabel")}
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={step + 1}
        >
          <div
            className="h-full bg-[var(--accent-primary)] transition-[width]"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <fieldset className="min-w-0">
        <legend className="sr-only">{t(`steps.${step}.title`)}</legend>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold outline-none"
        >
          {t(`steps.${step}.title`)}
        </h2>
        <p className="mt-3 text-[var(--text-secondary)]">
          {t(`steps.${step}.description`)}
        </p>
        {showValidation ? (
          <p
            className="mt-4 border-s-2 border-[var(--error)] ps-3 text-[var(--error)]"
            role="alert"
          >
            {t("validation.completeStep")}
          </p>
        ) : null}

        <div className="mt-8 space-y-10">
          {steps[step].map((question) => (
            <fieldset
              key={question}
              className="min-w-0"
              aria-describedby={`${question}-hint`}
            >
              <legend className="font-semibold">
                {t(`questions.${question}.label`)}
              </legend>
              <p
                id={`${question}-hint`}
                className="mt-1 text-[length:var(--text-small)] text-[var(--text-muted)]"
              >
                {t(`questions.${question}.hint`)}
              </p>
              <div
                className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {optionIds[question].map((option) => {
                  const multiple = question === "fieldsOfInterest";
                  const checked = multiple
                    ? (answers.fieldsOfInterest ?? []).includes(
                        option as AcademySchoolId,
                      )
                    : answers[question] === option;
                  return (
                    <label
                      key={option}
                      className="flex min-h-12 cursor-pointer items-center gap-3 border border-[var(--border-subtle)] p-4 has-[:checked]:border-[var(--accent-primary)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
                    >
                      <input
                        type={multiple ? "checkbox" : "radio"}
                        name={question}
                        value={option}
                        checked={checked}
                        onChange={() =>
                          multiple
                            ? toggleField(option as AcademySchoolId)
                            : choose(question, option)
                        }
                      />
                      <span>{t(`questions.${question}.options.${option}`)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </fieldset>

      <aside className="mt-10 border-s-2 border-[var(--border-strong)] ps-4 text-[length:var(--text-small)] text-[var(--text-secondary)]">
        <p className="font-semibold">{t("privacy.title")}</p>
        <p className="mt-1">{t("privacy.body")}</p>
      </aside>

      <div className="mt-8 flex flex-wrap gap-3">
        {step > 0 ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setStep((current) => current - 1);
              setStatusKey("status.stepChanged");
              setShowValidation(false);
            }}
          >
            {t("actions.previous")}
          </button>
        ) : null}
        <button type="submit" className="btn btn-primary">
          {t(
            step === steps.length - 1
              ? "actions.showRecommendation"
              : "actions.next",
          )}
        </button>
        <button type="button" className="btn btn-ghost" onClick={restart}>
          {t("actions.restart")}
        </button>
      </div>
    </form>
  );
}
