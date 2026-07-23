import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { academySchools } from "@/data/academy";
import { Link } from "@/lib/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.academy.schools" });
  return buildPageMetadata(locale, t("title"), t("description"), "/academy/schools");
}

export default async function AcademySchoolsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("academy.schools");
  const shared = await getTranslations("academy.shared");
  const common = await getTranslations("common");

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [
        { name: common("home"), path: "" },
        { name: shared("academy"), path: "/academy" },
        { name: t("title"), path: "/academy/schools" },
      ])} />
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("intro")} />
      <section className="section">
        <Container>
          <ol className="border-y border-[var(--border-strong)]">
            {academySchools.map((school, index) => (
              <li key={school.id} className="border-b border-[var(--border-subtle)] last:border-b-0">
                <Link
                  href={`/academy/schools/${school.slug}`}
                  className="grid gap-5 py-8 sm:grid-cols-[3rem_minmax(0,1fr)_minmax(12rem,0.5fr)]"
                >
                  <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[length:var(--text-h2)] font-semibold">
                      {shared(`schools.${school.id}`)}
                    </span>
                    <span className="mt-2 block text-[var(--text-secondary)]">
                      {t(`items.${school.id}.summary`)}
                    </span>
                  </span>
                  <span className="text-[length:var(--text-small)] text-[var(--text-muted)]">
                    {school.disciplineKeys.map((key) => shared(`disciplines.${key}`)).join(t("disciplineSeparator"))}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
