import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export async function AcademyFooterContext() {
  const t = await getTranslations("academy.chrome");

  return (
    <aside className="border-y border-[var(--border-strong)] bg-[var(--background-secondary)] py-10">
      <Container>
        <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="eyebrow">{t("name")}</p>
            <p className="mt-3 max-w-[46rem] text-[var(--text-secondary)]">
              {t("footerContext")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/academy/find-your-path">
              {t("findPathCta")}
            </ButtonLink>
            <ButtonLink href="/academy/apply" variant="secondary">
              {t("applyCta")}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </aside>
  );
}
