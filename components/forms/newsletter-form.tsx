"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "@/lib/i18n/navigation";
import { submitForm } from "@/lib/forms/service";
import {
  newsletterSchema,
  type NewsletterValues,
} from "@/lib/validation/schemas";
import { cn } from "@/lib/utilities/cn";

type NewsletterFormProps = {
  compact?: boolean;
};

export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const t = useTranslations("forms.newsletter");
  const tCommon = useTranslations("common");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverOk, setServerOk] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      consent: undefined,
      website: "",
    },
  });

  async function onSubmit(values: NewsletterValues) {
    setServerMessage(null);
    const result = await submitForm("newsletter", values);
    setServerOk(result.ok);
    setServerMessage(result.ok ? t("success") : t("backendDisconnected"));
    if (!result.ok) reset(undefined, { keepValues: true });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("newsletter-form", compact ? "space-y-3.5" : "space-y-5")}
      noValidate
    >
      {!compact ? (
        <p className="text-[length:var(--text-small)] text-[var(--text-muted)]">
          {t("note")}
        </p>
      ) : null}

      <div className="newsletter-row">
        <div className="form-field min-w-0">
          <label htmlFor="newsletter-email" className="text-[length:var(--text-caption)] font-medium text-[var(--text-secondary)]">
            {t("fields.email")}
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder={t("fields.emailPlaceholder")}
            className="min-h-11"
            {...register("email")}
          />
          {errors.email ? (
            <p className="form-error">{errors.email.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          className="btn btn-primary min-h-11 shrink-0 px-5"
          disabled={isSubmitting}
        >
          {isSubmitting ? t("submitting") : t("submit")}
        </button>
      </div>

      <label className="newsletter-consent">
        <input type="checkbox" {...register("consent")} />
        <span>
          {t("fields.consentPrefix")}{" "}
          <Link
            href="/privacy"
            className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
          >
            {t("fields.privacyLink")}
          </Link>
          {t("fields.consentSuffix")}
        </span>
      </label>
      {errors.consent ? (
        <p className="form-error">{errors.consent.message}</p>
      ) : null}

      <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
        {t("privacyNote")}
      </p>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="newsletter-website">{tCommon("honeypotWebsite")}</label>
        <input
          id="newsletter-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverMessage ? (
        <p
          role="status"
          className={
            serverOk
              ? "text-[length:var(--text-small)] text-[var(--success)]"
              : "text-[length:var(--text-small)] text-[var(--warning)]"
          }
        >
          {serverMessage}
        </p>
      ) : null}
    </form>
  );
}
