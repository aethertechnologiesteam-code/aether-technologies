"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { authService } from "@/lib/auth/service";
import { Link } from "@/lib/i18n/navigation";
import {
  signInSchema,
  type SignInValues,
} from "@/lib/validation/schemas";

export function SignInForm() {
  const t = useTranslations("auth.signIn");
  const [message, setMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  async function onSubmit(values: SignInValues) {
    setMessage(null);
    const result = await authService.signIn({
      email: values.email,
      password: values.password,
      remember: values.remember,
    });
    // Password is never stored; authService returns NOT_CONFIGURED in this phase.
    setMessage(result.message || t("backendDisconnected"));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <p className="form-hint">{t("statusNote")}</p>

      <div className="form-field">
        <label htmlFor="sign-in-email">{t("fields.email")}</label>
        <input
          id="sign-in-email"
          type="email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="form-error">{errors.email.message}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="sign-in-password">{t("fields.password")}</label>
        <input
          id="sign-in-password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password ? (
          <p className="form-error">{errors.password.message}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label className="flex items-center gap-3 font-normal">
          <input type="checkbox" {...register("remember")} />
          <span>{t("fields.remember")}</span>
        </label>
      </div>

      <p className="form-hint">{t("forgotDisabled")}</p>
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
        {t("noAccount")}{" "}
        <Link href="/sign-up" className="text-[var(--accent)] underline-offset-2 hover:underline">
          {t("signUpLink")}
        </Link>
      </p>
    </form>
  );
}
