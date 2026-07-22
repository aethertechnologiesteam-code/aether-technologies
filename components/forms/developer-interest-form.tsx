"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "@/lib/i18n/navigation";
import { submitForm } from "@/lib/forms/service";
import {
  developerInterestSchema,
  type DeveloperInterestValues,
} from "@/lib/validation/schemas";

export function DeveloperInterestForm() {
  const t = useTranslations("developers.form");
  const tCommon = useTranslations("common");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverOk, setServerOk] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DeveloperInterestValues>({
    resolver: zodResolver(developerInterestSchema),
    defaultValues: {
      name: "",
      email: "",
      expertise: "",
      companyOrProject: "",
      interest: "",
      consent: undefined,
      website: "",
    },
  });

  async function onSubmit(values: DeveloperInterestValues) {
    setServerMessage(null);
    const result = await submitForm("developer", values);
    setServerOk(result.ok);
    setServerMessage(result.ok ? t("success") : t("backendDisconnected"));
    if (!result.ok) reset(undefined, { keepValues: true });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      <p className="form-hint">{t("note")}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="dev-name">{t("fields.name")}</label>
          <input id="dev-name" autoComplete="name" {...register("name")} />
          {errors.name ? (
            <p className="form-error">{errors.name.message}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="dev-email">{t("fields.email")}</label>
          <input
            id="dev-email"
            type="email"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email ? (
            <p className="form-error">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="dev-expertise">{t("fields.expertise")}</label>
          <input id="dev-expertise" {...register("expertise")} />
          {errors.expertise ? (
            <p className="form-error">{errors.expertise.message}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="dev-company">{t("fields.companyOrProject")}</label>
          <input id="dev-company" {...register("companyOrProject")} />
          {errors.companyOrProject ? (
            <p className="form-error">{errors.companyOrProject.message}</p>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="dev-interest">{t("fields.interest")}</label>
        <textarea id="dev-interest" rows={5} {...register("interest")} />
        {errors.interest ? (
          <p className="form-error">{errors.interest.message}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label className="flex items-start gap-3 font-normal">
          <input type="checkbox" className="mt-1" {...register("consent")} />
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
          <p className="form-error">{errors.consent.message}</p>
        ) : null}
      </div>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="dev-website">{tCommon("honeypotWebsite")}</label>
        <input
          id="dev-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverMessage ? (
        <p
          role="status"
          className={serverOk ? "text-[var(--success)]" : "text-[var(--warning)]"}
        >
          {serverMessage}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? "…" : t("submit")}
      </button>
    </form>
  );
}
