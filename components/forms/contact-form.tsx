"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { type FieldPath, useForm } from "react-hook-form";
import {
  contactCategories,
  type ContactCategoryId,
} from "@/data/contact";
import { Link } from "@/lib/i18n/navigation";
import { submitForm } from "@/lib/forms/service";
import {
  contactSchema,
  type ContactValues,
} from "@/lib/validation/schemas";
import type { Locale } from "@/lib/i18n/config";

const visibleFields = [
  "name",
  "email",
  "organization",
  "role",
  "region",
  "enquiryType",
  "message",
  "consent",
] as const;

type VisibleField = (typeof visibleFields)[number];
type ServerMessageKey =
  | "success"
  | "serverValidation"
  | "networkError"
  | "spamError";

const fieldIds: Record<VisibleField, string> = {
  name: "contact-name",
  email: "contact-email",
  organization: "contact-organization",
  role: "contact-role",
  region: "contact-region",
  enquiryType: "contact-type",
  message: "contact-message",
  consent: "contact-consent",
};

type ContactFormProps = {
  initialCategory?: ContactCategoryId;
};

export function ContactForm({ initialCategory = "general" }: ContactFormProps) {
  const t = useTranslations("forms.contact");
  const locale = useLocale() as Locale;
  const summaryRef = useRef<HTMLDivElement>(null);
  const [serverMessage, setServerMessage] = useState<ServerMessageKey | null>(
    null,
  );
  const [serverOk, setServerOk] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    shouldFocusError: false,
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      role: "",
      region: "",
      enquiryType: initialCategory,
      message: "",
      consent: false as unknown as true,
      locale,
      website: "",
    },
  });

  const errorFields = visibleFields.filter((field) => errors[field]);

  function focusErrorSummary() {
    window.setTimeout(() => summaryRef.current?.focus(), 0);
  }

  function onInvalid() {
    setServerMessage(null);
    focusErrorSummary();
  }

  async function onSubmit(values: ContactValues) {
    setServerMessage(null);
    const result = await submitForm("contact", { ...values, locale });
    setServerOk(result.ok);

    if (result.ok) {
      setServerMessage("success");
      reset({
        name: "",
        email: "",
        organization: "",
        role: "",
        region: "",
        enquiryType: initialCategory,
        message: "",
        consent: false as unknown as true,
        locale,
        website: "",
      });
      return;
    }

    if (result.code === "VALIDATION") {
      const serverFields = (result.fieldErrors ?? []).filter(
        (field): field is FieldPath<ContactValues> =>
          (visibleFields as readonly string[]).includes(field),
      );
      serverFields.forEach((field) => setError(field, { type: "server" }));
      setServerMessage("serverValidation");
      if (serverFields.length > 0) focusErrorSummary();
      return;
    }

    setServerMessage(result.code === "SPAM" ? "spamError" : "networkError");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className="space-y-5"
      noValidate
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className="text-[length:var(--text-h2)] font-semibold">
        {t("title")}
      </h2>
      <p className="form-hint">{t("note")}</p>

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
                <a
                  href={`#${fieldIds[field]}`}
                  className="underline underline-offset-2"
                >
                  {t(`validation.${field}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="contact-name">{t("fields.name")}</label>
          <input
            id="contact-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="contact-name-error" className="form-error">
              {t("validation.name")}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">{t("fields.email")}</label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="contact-email-error" className="form-error">
              {t("validation.email")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="contact-organization">
            {t("fields.organization")}
          </label>
          <input
            id="contact-organization"
            autoComplete="organization"
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={
              errors.organization ? "contact-organization-error" : undefined
            }
            {...register("organization")}
          />
          {errors.organization ? (
            <p id="contact-organization-error" className="form-error">
              {t("validation.organization")}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="contact-role">{t("fields.role")}</label>
          <input
            id="contact-role"
            autoComplete="organization-title"
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "contact-role-error" : undefined}
            {...register("role")}
          />
          {errors.role ? (
            <p id="contact-role-error" className="form-error">
              {t("validation.role")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="contact-region">{t("fields.region")}</label>
          <input
            id="contact-region"
            autoComplete="country-name"
            aria-invalid={Boolean(errors.region)}
            aria-describedby={errors.region ? "contact-region-error" : undefined}
            {...register("region")}
          />
          {errors.region ? (
            <p id="contact-region-error" className="form-error">
              {t("validation.region")}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="contact-type">{t("fields.enquiryType")}</label>
          <select
            id="contact-type"
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={
              errors.enquiryType ? "contact-type-error" : undefined
            }
            {...register("enquiryType")}
          >
            {contactCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {t(category.labelKey)}
              </option>
            ))}
          </select>
          {errors.enquiryType ? (
            <p id="contact-type-error" className="form-error">
              {t("validation.enquiryType")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">{t("fields.message")}</label>
        <textarea
          id="contact-message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          {...register("message")}
        />
        {errors.message ? (
          <p id="contact-message-error" className="form-error">
            {t("validation.message")}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label className="flex items-start gap-3 font-normal">
          <input
            id="contact-consent"
            type="checkbox"
            className="mt-1"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "contact-consent-error" : undefined
            }
            {...register("consent")}
          />
          <span>
            {t("fields.consentPrefix")}{" "}
            <Link
              href="/privacy"
              className="text-[var(--accent)] underline-offset-2 hover:underline"
            >
              {t("fields.privacyLink")}
            </Link>
            {t("fields.consentSuffix")}
          </span>
        </label>
        {errors.consent ? (
          <p id="contact-consent-error" className="form-error">
            {t("validation.consent")}
          </p>
        ) : null}
      </div>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-website">{t("fields.website")}</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverMessage ? (
        <p
          role={serverOk ? "status" : "alert"}
          className={serverOk ? "text-[var(--success)]" : "text-[var(--warning)]"}
        >
          {t(serverMessage)}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
