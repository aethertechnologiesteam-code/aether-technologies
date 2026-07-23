"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { type FieldPath, useForm } from "react-hook-form";
import {
  academyPrograms,
  academySchools,
  applicationOptionIds,
} from "@/data/academy";
import { submitAcademyApplication } from "@/lib/academy/application-service";
import { Link } from "@/lib/i18n/navigation";
import {
  academyApplicationSchema,
  type AcademyApplicationValues,
} from "@/lib/validation/academy-application";

const stepFields = [
  [
    "fullName",
    "email",
    "phone",
    "countryRegion",
    "city",
    "ageEligible",
  ],
  [
    "educationalStage",
    "currentInstitution",
    "graduationStatus",
    "fieldOfStudy",
    "experienceLevel",
  ],
  [
    "preferredProgram",
    "areasOfInterest",
    "weeklyAvailability",
    "learningMode",
    "englishConfidence",
  ],
  ["motivation", "portfolioUrl", "privacyConsent", "processingConsent"],
] as const satisfies readonly (readonly FieldPath<AcademyApplicationValues>[])[];

const visibleFields = stepFields.flat();
type VisibleField = (typeof visibleFields)[number];
type MessageKey =
  | "notConfigured"
  | "serverValidation"
  | "networkError"
  | "spamError";

const fieldIds: Record<VisibleField, string> = {
  fullName: "academy-application-full-name",
  email: "academy-application-email",
  phone: "academy-application-phone",
  countryRegion: "academy-application-country-region",
  city: "academy-application-city",
  ageEligible: "academy-application-age-eligible",
  educationalStage: "academy-application-educational-stage",
  currentInstitution: "academy-application-current-institution",
  graduationStatus: "academy-application-graduation-status",
  fieldOfStudy: "academy-application-field-of-study",
  experienceLevel: "academy-application-experience-level",
  preferredProgram: "academy-application-preferred-program",
  areasOfInterest: "academy-application-areas-of-interest",
  weeklyAvailability: "academy-application-weekly-availability",
  learningMode: "academy-application-learning-mode",
  englishConfidence: "academy-application-english-confidence",
  motivation: "academy-application-motivation",
  portfolioUrl: "academy-application-portfolio-url",
  privacyConsent: "academy-application-privacy-consent",
  processingConsent: "academy-application-processing-consent",
};

function stepForField(field: string) {
  return stepFields.findIndex((fields) =>
    (fields as readonly string[]).includes(field),
  );
}

export function AcademyApplicationForm() {
  const t = useTranslations("academy.forms.application");
  const [step, setStep] = useState(0);
  const [serverMessage, setServerMessage] = useState<MessageKey | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AcademyApplicationValues>({
    resolver: zodResolver(academyApplicationSchema),
    shouldFocusError: false,
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      countryRegion: "",
      city: "",
      ageEligible: false as unknown as true,
      educationalStage: undefined,
      currentInstitution: "",
      graduationStatus: undefined,
      fieldOfStudy: "",
      experienceLevel: undefined,
      preferredProgram: undefined,
      areasOfInterest: [],
      weeklyAvailability: undefined,
      learningMode: undefined,
      englishConfidence: undefined,
      motivation: "",
      portfolioUrl: "",
      privacyConsent: false as unknown as true,
      processingConsent: false as unknown as true,
      website: "",
    },
  });

  const currentFields =
    step < stepFields.length ? stepFields[step] : visibleFields;
  const errorFields = currentFields.filter((field) => errors[field]);

  function focusSummary() {
    window.setTimeout(() => summaryRef.current?.focus(), 0);
  }

  function focusStepHeading() {
    window.setTimeout(() => stepHeadingRef.current?.focus(), 0);
  }

  async function nextStep() {
    setServerMessage(null);
    const valid = await trigger([...stepFields[step]], { shouldFocus: false });
    if (!valid) {
      focusSummary();
      return;
    }
    setStep((current) => current + 1);
    focusStepHeading();
  }

  function previousStep() {
    setServerMessage(null);
    setStep((current) => Math.max(0, current - 1));
    focusStepHeading();
  }

  function onInvalid() {
    const firstInvalid = visibleFields.find((field) => errors[field]);
    if (firstInvalid) {
      const targetStep = stepForField(firstInvalid);
      if (targetStep >= 0) setStep(targetStep);
    }
    focusSummary();
  }

  async function onSubmit(values: AcademyApplicationValues) {
    setServerMessage(null);
    const result = await submitAcademyApplication(values);

    if (result.ok) return;

    if (result.code === "VALIDATION") {
      const serverFields = (result.fieldErrors ?? []).filter(
        (field): field is VisibleField =>
          (visibleFields as readonly string[]).includes(field),
      );
      serverFields.forEach((field) => setError(field, { type: "server" }));
      const targetStep = serverFields.length ? stepForField(serverFields[0]) : 0;
      setStep(targetStep);
      setServerMessage("serverValidation");
      focusSummary();
      return;
    }

    setServerMessage(
      result.code === "NOT_CONFIGURED"
        ? "notConfigured"
        : result.code === "SPAM"
          ? "spamError"
          : "networkError",
    );
  }

  const values = getValues();

  return (
    <form
      noValidate
      aria-labelledby="academy-application-title"
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className="space-y-8"
    >
      <div>
        <h2
          id="academy-application-title"
          className="text-[length:var(--text-h2)] font-semibold"
        >
          {t("title")}
        </h2>
        <p className="mt-3 text-[var(--text-secondary)]">{t("note")}</p>
      </div>

      <nav aria-label={t("progress.label")}>
        <ol className="grid gap-2 sm:grid-cols-5">
          {[0, 1, 2, 3, 4].map((item) => (
            <li
              key={item}
              aria-current={step === item ? "step" : undefined}
              className={
                step === item
                  ? "border-s-4 border-[var(--accent-primary)] bg-[var(--background-secondary)] p-3 font-semibold"
                  : "border-s-4 border-[var(--border-subtle)] p-3 text-[var(--text-secondary)]"
              }
            >
              <span className="block text-[length:var(--text-caption)]">
                {t("progress.step", { current: item + 1, total: 5 })}
              </span>
              <span>{t(`steps.${item}.shortTitle`)}</span>
            </li>
          ))}
        </ol>
      </nav>

      {errorFields.length > 0 ? (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          className="rounded-[var(--radius-sm)] border border-[var(--error)] p-4 focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
        >
          <h3 className="font-semibold">{t("errorSummary.title")}</h3>
          <p className="mt-1 text-[var(--text-secondary)]">
            {t("errorSummary.description")}
          </p>
          <ul className="mt-3 list-disc space-y-1 ps-5">
            {errorFields.map((field) => (
              <li key={field}>
                <a href={`#${fieldIds[field]}`} className="underline underline-offset-2">
                  {t(`validation.${field}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <section aria-labelledby={`academy-application-step-${step}`}>
        <h3
          ref={stepHeadingRef}
          id={`academy-application-step-${step}`}
          tabIndex={-1}
          className="text-[length:var(--text-h3)] font-semibold focus:outline-none"
        >
          {t(`steps.${step}.title`)}
        </h3>
        <p className="mt-2 text-[var(--text-secondary)]">
          {t(`steps.${step}.description`)}
        </p>

        {step === 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {(["fullName", "email", "phone", "countryRegion", "city"] as const).map(
              (field) => (
                <div className="form-field" key={field}>
                  <label htmlFor={fieldIds[field]}>{t(`fields.${field}`)}</label>
                  <input
                    id={fieldIds[field]}
                    type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                    autoComplete={
                      field === "fullName"
                        ? "name"
                        : field === "email"
                          ? "email"
                          : field === "phone"
                            ? "tel"
                            : field === "countryRegion"
                              ? "country-name"
                              : "address-level2"
                    }
                    dir={
                      field === "email" || field === "phone" ? "ltr" : undefined
                    }
                    aria-invalid={Boolean(errors[field])}
                    aria-describedby={errors[field] ? `${fieldIds[field]}-error` : undefined}
                    {...register(field)}
                  />
                  {errors[field] ? (
                    <p id={`${fieldIds[field]}-error`} className="form-error">
                      {t(`validation.${field}`)}
                    </p>
                  ) : null}
                </div>
              ),
            )}
            <div className="form-field sm:col-span-2">
              <label className="flex items-start gap-3 font-normal">
                <input
                  id={fieldIds.ageEligible}
                  type="checkbox"
                  className="mt-1"
                  aria-invalid={Boolean(errors.ageEligible)}
                  aria-describedby={
                    errors.ageEligible ? `${fieldIds.ageEligible}-error` : undefined
                  }
                  {...register("ageEligible")}
                />
                <span>{t("fields.ageEligible")}</span>
              </label>
              {errors.ageEligible ? (
                <p id={`${fieldIds.ageEligible}-error`} className="form-error">
                  {t("validation.ageEligible")}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <SelectField
              field="educationalStage"
              id={fieldIds.educationalStage}
              options={applicationOptionIds.educationalStages}
              register={register}
              error={Boolean(errors.educationalStage)}
              t={t}
            />
            <div className="form-field">
              <label htmlFor={fieldIds.currentInstitution}>
                {t("fields.currentInstitution")}
              </label>
              <input
                id={fieldIds.currentInstitution}
                autoComplete="organization"
                aria-invalid={Boolean(errors.currentInstitution)}
                aria-describedby={
                  errors.currentInstitution
                    ? `${fieldIds.currentInstitution}-error`
                    : undefined
                }
                {...register("currentInstitution")}
              />
              {errors.currentInstitution ? (
                <p id={`${fieldIds.currentInstitution}-error`} className="form-error">
                  {t("validation.currentInstitution")}
                </p>
              ) : null}
            </div>
            <SelectField
              field="graduationStatus"
              id={fieldIds.graduationStatus}
              options={applicationOptionIds.graduationStatuses}
              register={register}
              error={Boolean(errors.graduationStatus)}
              t={t}
            />
            <div className="form-field">
              <label htmlFor={fieldIds.fieldOfStudy}>{t("fields.fieldOfStudy")}</label>
              <input
                id={fieldIds.fieldOfStudy}
                aria-invalid={Boolean(errors.fieldOfStudy)}
                aria-describedby={
                  errors.fieldOfStudy ? `${fieldIds.fieldOfStudy}-error` : undefined
                }
                {...register("fieldOfStudy")}
              />
              {errors.fieldOfStudy ? (
                <p id={`${fieldIds.fieldOfStudy}-error`} className="form-error">
                  {t("validation.fieldOfStudy")}
                </p>
              ) : null}
            </div>
            <SelectField
              field="experienceLevel"
              id={fieldIds.experienceLevel}
              options={applicationOptionIds.experienceLevels}
              register={register}
              error={Boolean(errors.experienceLevel)}
              t={t}
            />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-8 space-y-5">
            <SelectField
              field="preferredProgram"
              id={fieldIds.preferredProgram}
              options={academyPrograms.map((program) => program.id)}
              register={register}
              error={Boolean(errors.preferredProgram)}
              t={t}
              optionGroup="programs"
            />
            <fieldset
              id={fieldIds.areasOfInterest}
              aria-invalid={Boolean(errors.areasOfInterest)}
              aria-describedby={
                errors.areasOfInterest
                  ? `${fieldIds.areasOfInterest}-error`
                  : `${fieldIds.areasOfInterest}-hint`
              }
              className="form-field"
            >
              <legend>{t("fields.areasOfInterest")}</legend>
              <p
                id={`${fieldIds.areasOfInterest}-hint`}
                className="form-hint"
              >
                {t("fields.areasOfInterestHint")}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {academySchools.map((school) => (
                  <label key={school.id} className="flex items-start gap-3 font-normal">
                    <input
                      type="checkbox"
                      value={school.id}
                      className="mt-1"
                      {...register("areasOfInterest")}
                    />
                    <span>{t(`options.interests.${school.id}`)}</span>
                  </label>
                ))}
              </div>
              {errors.areasOfInterest ? (
                <p id={`${fieldIds.areasOfInterest}-error`} className="form-error">
                  {t("validation.areasOfInterest")}
                </p>
              ) : null}
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-3">
              <SelectField
                field="weeklyAvailability"
                id={fieldIds.weeklyAvailability}
                options={applicationOptionIds.weeklyAvailability}
                register={register}
                error={Boolean(errors.weeklyAvailability)}
                t={t}
              />
              <SelectField
                field="learningMode"
                id={fieldIds.learningMode}
                options={applicationOptionIds.learningModes}
                register={register}
                error={Boolean(errors.learningMode)}
                t={t}
              />
              <SelectField
                field="englishConfidence"
                id={fieldIds.englishConfidence}
                options={applicationOptionIds.englishConfidence}
                register={register}
                error={Boolean(errors.englishConfidence)}
                t={t}
              />
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-8 space-y-5">
            <div className="form-field">
              <label htmlFor={fieldIds.motivation}>{t("fields.motivation")}</label>
              <textarea
                id={fieldIds.motivation}
                rows={8}
                aria-invalid={Boolean(errors.motivation)}
                aria-describedby={
                  errors.motivation ? `${fieldIds.motivation}-error` : undefined
                }
                {...register("motivation")}
              />
              {errors.motivation ? (
                <p id={`${fieldIds.motivation}-error`} className="form-error">
                  {t("validation.motivation")}
                </p>
              ) : null}
            </div>
            <div className="form-field">
              <label htmlFor={fieldIds.portfolioUrl}>{t("fields.portfolioUrl")}</label>
              <input
                id={fieldIds.portfolioUrl}
                type="url"
                inputMode="url"
                dir="ltr"
                placeholder={t("fields.portfolioPlaceholder")}
                aria-invalid={Boolean(errors.portfolioUrl)}
                aria-describedby={
                  errors.portfolioUrl ? `${fieldIds.portfolioUrl}-error` : undefined
                }
                {...register("portfolioUrl")}
              />
              {errors.portfolioUrl ? (
                <p id={`${fieldIds.portfolioUrl}-error`} className="form-error">
                  {t("validation.portfolioUrl")}
                </p>
              ) : null}
            </div>
            <div
              role="note"
              className="rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-secondary)] p-5"
            >
              <h4 className="font-semibold">{t("cv.title")}</h4>
              <p className="mt-2 text-[var(--text-secondary)]">{t("cv.unavailable")}</p>
            </div>
            {(["privacyConsent", "processingConsent"] as const).map((field) => (
              <div className="form-field" key={field}>
                <label className="flex items-start gap-3 font-normal">
                  <input
                    id={fieldIds[field]}
                    type="checkbox"
                    className="mt-1"
                    aria-invalid={Boolean(errors[field])}
                    aria-describedby={
                      errors[field] ? `${fieldIds[field]}-error` : undefined
                    }
                    {...register(field)}
                  />
                  <span>
                    {field === "privacyConsent" ? (
                      <>
                        {t("fields.privacyConsentPrefix")}{" "}
                        <Link
                          href="/academy/applicant-privacy"
                          className="text-[var(--accent)] underline underline-offset-2"
                        >
                          {t("fields.privacyLink")}
                        </Link>
                        {t("fields.privacyConsentSuffix")}
                      </>
                    ) : (
                      t("fields.processingConsent")
                    )}
                  </span>
                </label>
                {errors[field] ? (
                  <p id={`${fieldIds[field]}-error`} className="form-error">
                    {t(`validation.${field}`)}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        {step === 4 ? (
          <dl className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-strong)]">
            {visibleFields.map((field) => (
              <div key={field} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] sm:gap-6">
                <dt className="font-semibold">{t(`fields.${field}`)}</dt>
                <dd className="break-words text-[var(--text-secondary)]">
                  {reviewValue(field, values, t)}
                </dd>
              </div>
            ))}
            <div className="grid gap-1 py-4 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] sm:gap-6">
              <dt className="font-semibold">{t("cv.title")}</dt>
              <dd className="text-[var(--text-secondary)]">{t("cv.notProvided")}</dd>
            </div>
          </dl>
        ) : null}
      </section>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="academy-application-website">{t("fields.website")}</label>
        <input
          id="academy-application-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverMessage ? (
        <p role="alert" className="text-[var(--warning)]">
          {t(`status.${serverMessage}`)}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {step > 0 ? (
          <button type="button" className="btn btn-secondary" onClick={previousStep}>
            {t("actions.back")}
          </button>
        ) : null}
        {step < 3 ? (
          <button type="button" className="btn btn-primary" onClick={nextStep}>
            {t("actions.next")}
          </button>
        ) : null}
        {step === 3 ? (
          <button type="button" className="btn btn-primary" onClick={nextStep}>
            {t("actions.review")}
          </button>
        ) : null}
        {step === 4 ? (
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t("actions.submitting") : t("actions.submit")}
          </button>
        ) : null}
      </div>
    </form>
  );
}

type Translator = ReturnType<typeof useTranslations<"academy.forms.application">>;

type SelectFieldProps = {
  field:
    | "educationalStage"
    | "graduationStatus"
    | "experienceLevel"
    | "preferredProgram"
    | "weeklyAvailability"
    | "learningMode"
    | "englishConfidence";
  id: string;
  options: readonly string[];
  register: ReturnType<typeof useForm<AcademyApplicationValues>>["register"];
  error: boolean;
  t: Translator;
  optionGroup?: "programs";
};

function SelectField({
  field,
  id,
  options,
  register,
  error,
  t,
  optionGroup,
}: SelectFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{t(`fields.${field}`)}</label>
      <select
        id={id}
        defaultValue=""
        aria-invalid={error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...register(field)}
      >
        <option value="" disabled>
          {t("fields.selectPlaceholder")}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {t(
              optionGroup === "programs"
                ? `options.programs.${option}`
                : `options.${field}.${option}`,
            )}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-error`} className="form-error">
          {t(`validation.${field}`)}
        </p>
      ) : null}
    </div>
  );
}

function reviewValue(
  field: VisibleField,
  values: AcademyApplicationValues,
  t: Translator,
) {
  const value = values[field];
  if (field === "areasOfInterest") {
    return values.areasOfInterest
      .map((interest) => t(`options.interests.${interest}`))
      .join(t("review.listSeparator"));
  }
  if (
    field === "ageEligible" ||
    field === "privacyConsent" ||
    field === "processingConsent"
  ) {
    return t("review.confirmed");
  }
  if (field === "preferredProgram") {
    return t(`options.programs.${values.preferredProgram}`);
  }
  if (
    field === "educationalStage" ||
    field === "graduationStatus" ||
    field === "experienceLevel" ||
    field === "weeklyAvailability" ||
    field === "learningMode" ||
    field === "englishConfidence"
  ) {
    return t(`options.${field}.${value}`);
  }
  return value || t("review.notProvided");
}
