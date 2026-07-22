"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { authService } from "@/lib/auth/service";
import { Link } from "@/lib/i18n/navigation";
import {
  signUpSchema,
  type SignUpValues,
} from "@/lib/validation/schemas";

export function SignUpForm() {
  const t = useTranslations("auth.signUp");
  const locale = useLocale();
  const [message, setMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      country: "",
      language: locale,
      acceptTerms: undefined,
    },
  });

  async function onSubmit(values: SignUpValues) {
    setMessage(null);
    const result = await authService.signUp({
      fullName: values.fullName,
      email: values.email,
      password: values.password,
      country: values.country,
      language: values.language,
      acceptTerms: values.acceptTerms,
    });
    // Never persist password client-side; service returns NOT_CONFIGURED.
    setMessage(result.message || t("backendDisconnected"));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <p className="form-hint">{t("statusNote")}</p>

      <div className="form-field">
        <label htmlFor="sign-up-name">{t("fields.fullName")}</label>
        <input
          id="sign-up-name"
          autoComplete="name"
          {...register("fullName")}
        />
        {errors.fullName ? (
          <p className="form-error">{errors.fullName.message}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="sign-up-email">{t("fields.email")}</label>
        <input
          id="sign-up-email"
          type="email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="form-error">{errors.email.message}</p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="sign-up-password">{t("fields.password")}</label>
          <input
            id="sign-up-password"
            type="password"
            autoComplete="new-password"
            {...register("password")}
          />
          <p className="form-hint">{t("passwordHint")}</p>
          {errors.password ? (
            <p className="form-error">{errors.password.message}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="sign-up-confirm">{t("fields.confirmPassword")}</label>
          <input
            id="sign-up-confirm"
            type="password"
            autoComplete="new-password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? (
            <p className="form-error">{errors.confirmPassword.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="sign-up-country">{t("fields.country")}</label>
          <input id="sign-up-country" {...register("country")} />
          {errors.country ? (
            <p className="form-error">{errors.country.message}</p>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="sign-up-language">{t("fields.language")}</label>
          <input id="sign-up-language" {...register("language")} />
          {errors.language ? (
            <p className="form-error">{errors.language.message}</p>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label className="flex items-start gap-3 font-normal">
          <input type="checkbox" className="mt-1" {...register("acceptTerms")} />
          <span>
            {t("fields.acceptTerms")}{" "}
            <Link href="/legal/terms" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Terms
            </Link>
            {" · "}
            <Link href="/legal/privacy" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Privacy
            </Link>
          </span>
        </label>
        {errors.acceptTerms ? (
          <p className="form-error">{errors.acceptTerms.message}</p>
        ) : null}
      </div>

      <p className="form-hint">{t("socialDisabled")}</p>

      {message ? (
        <p role="status" className="text-[var(--warning)]">
          {message}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? "…" : t("submit")}
      </button>

      <p className="text-[length:var(--text-small)] text-[var(--text-secondary)]">
        {t("haveAccount")}{" "}
        <Link href="/sign-in" className="text-[var(--accent)] underline-offset-2 hover:underline">
          {t("signInLink")}
        </Link>
      </p>
    </form>
  );
}
