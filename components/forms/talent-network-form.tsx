"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "@/lib/i18n/navigation";
import {
  talentNetworkSchema,
  type TalentNetworkValues,
} from "@/lib/validation/schemas";

export function TalentNetworkForm() {
  const t = useTranslations("forms.talentNetwork");
  const tCommon = useTranslations("common");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverOk, setServerOk] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TalentNetworkValues>({
    resolver: zodResolver(talentNetworkSchema),
    defaultValues: {
      name: "",
      email: "",
      discipline: "",
      location: "",
      link: "",
      message: "",
      consent: undefined,
      website: "",
    },
  });

  async function onSubmit(values: TalentNetworkValues) {
    setServerMessage(null);
    void values;
    await new Promise((r) => setTimeout(r, 400));
    setServerOk(false);
    setServerMessage(t("notConfigured"));
    reset(undefined, { keepValues: true });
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
          <label htmlFor="talent-name">{t("fields.name")}</label>
          <input id="talent-name" autoComplete="name" {...register("name")} />
          {errors.name ? (
            <p className="form-error">{t("validation.name")}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="talent-email">{t("fields.email")}</label>
          <input
            id="talent-email"
            type="email"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email ? (
            <p className="form-error">{t("validation.email")}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="talent-discipline">{t("fields.discipline")}</label>
          <input id="talent-discipline" {...register("discipline")} />
          {errors.discipline ? (
            <p className="form-error">{t("validation.discipline")}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="talent-location">{t("fields.location")}</label>
          <input id="talent-location" {...register("location")} />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="talent-link">{t("fields.link")}</label>
        <input
          id="talent-link"
          type="url"
          placeholder="https://"
          {...register("link")}
        />
        {errors.link ? (
          <p className="form-error">{t("validation.link")}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="talent-message">{t("fields.message")}</label>
        <textarea id="talent-message" rows={5} {...register("message")} />
        {errors.message ? (
          <p className="form-error">{t("validation.message")}</p>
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
          <p className="form-error">{t("validation.consent")}</p>
        ) : null}
      </div>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="talent-website">{tCommon("honeypotWebsite")}</label>
        <input
          id="talent-website"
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
