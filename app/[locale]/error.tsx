"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function LocaleError({ error, reset }: ErrorPageProps) {
  const t = useTranslations("errors.server");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section">
      <Container className="text-center">
        <p className="eyebrow">{t("code")}</p>
        <h1 className="display-l mt-4">{t("title")}</h1>
        <p className="mx-auto mt-4 max-w-md text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
          {t("body")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={reset}>
            {t("retry")}
          </button>
          <ButtonLink href="/" variant="secondary">
            {t("home")}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
