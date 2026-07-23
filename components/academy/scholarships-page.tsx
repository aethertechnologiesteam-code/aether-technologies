import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyPageShell } from "@/components/academy/academy-page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import {
  academyScholarships,
  scholarshipTypeIds,
} from "@/data/academy";

type ScholarshipsPageProps = {
  locale: string;
};

export async function ScholarshipsPage({ locale }: ScholarshipsPageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("academy.scholarships");

  return (
    <AcademyPageShell
      locale={locale}
      path="/academy/scholarships"
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("intro")}
      actions={<ButtonLink href="/contact">{t("contactCta")}</ButtonLink>}
    >
      <section className="section" aria-labelledby="support-types-title">
        <Container>
          <h2 id="support-types-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("types.title")}
          </h2>
          <p className="mt-4 max-w-[48rem] text-[var(--text-secondary)]">
            {t("types.body")}
          </p>
          <ul className="mt-10 grid gap-px bg-[var(--border-strong)] md:grid-cols-2 lg:grid-cols-3">
            {scholarshipTypeIds.map((id) => (
              <li key={id} className="bg-[var(--background-primary)] p-6">
                <h3 className="font-semibold">{t(`types.items.${id}.title`)}</h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`types.items.${id}.body`)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="opportunities-title">
        <Container>
          <h2 id="opportunities-title" className="text-[length:var(--text-h1)] font-semibold">
            {t("opportunities.title")}
          </h2>
          {academyScholarships.length === 0 ? (
            <EmptyState
              className="mt-10"
              title={t("empty.title")}
              description={t("empty.body")}
              action={
                <ButtonLink href="/academy/admissions" variant="secondary">
                  {t("empty.cta")}
                </ButtonLink>
              }
            />
          ) : (
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {academyScholarships.map((scholarship) => (
                <li
                  key={scholarship.id}
                  className="border border-[var(--border-strong)] p-6"
                >
                  <h3 className="font-semibold">
                    {t(`published.${scholarship.id}.title`)}
                  </h3>
                  <p className="mt-2 text-[var(--text-secondary)]">
                    {t(`published.${scholarship.id}.body`)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </AcademyPageShell>
  );
}
