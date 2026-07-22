"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "@/lib/i18n/navigation";
import { submitForm } from "@/lib/forms/service";
import {
  contactSchema,
  type ContactValues,
} from "@/lib/validation/schemas";

const enquiryTypes = [
  "general",
  "partnership",
  "developer",
  "enterprise",
  "press",
  "careers",
  "nova-updates",
] as const;

export function ContactForm() {
  const t = useTranslations("contact.form");
  const tCommon = useTranslations("common");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverOk, setServerOk] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      role: "",
      region: "",
      enquiryType: "general",
      message: "",
      consent: false as unknown as true,
      website: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setServerMessage(null);
    const result = await submitForm("contact", values);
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="contact-name">{t("fields.name")}</label>
          <input id="contact-name" autoComplete="name" {...register("name")} />
          {errors.name ? (
            <p className="form-error">{errors.name.message}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">{t("fields.email")}</label>
          <input
            id="contact-email"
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
          <label htmlFor="contact-org">{t("fields.organization")}</label>
          <input
            id="contact-org"
            autoComplete="organization"
            {...register("organization")}
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-role">{t("fields.role")}</label>
          <input id="contact-role" {...register("role")} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="contact-region">{t("fields.region")}</label>
          <input id="contact-region" {...register("region")} />
          {errors.region ? (
            <p className="form-error">{errors.region.message}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="contact-type">{t("fields.enquiryType")}</label>
          <select id="contact-type" {...register("enquiryType")}>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {t(`enquiryTypes.${type}`)}
              </option>
            ))}
          </select>
          {errors.enquiryType ? (
            <p className="form-error">{errors.enquiryType.message}</p>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">{t("fields.message")}</label>
        <textarea id="contact-message" rows={6} {...register("message")} />
        {errors.message ? (
          <p className="form-error">{errors.message.message}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label className="flex items-start gap-3 font-normal">
          <input
            type="checkbox"
            className="mt-1"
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
          <p className="form-error">{errors.consent.message}</p>
        ) : null}
      </div>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-website">{tCommon("honeypotWebsite")}</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <p className="form-hint">{t("note")}</p>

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
