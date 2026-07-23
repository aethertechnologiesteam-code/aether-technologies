import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { academyPrograms } from "@/data/academy";
import { Link } from "@/lib/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.academy.programs" });
  return buildPageMetadata(locale, t("title"), t("description"), "/academy/programs");
}

export default async function AcademyProgramsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("academy.programs");
  const shared = await getTranslations("academy.shared");
  const common = await getTranslations("common");

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [
        { name: common("home"), path: "" },
        { name: shared("academy"), path: "/academy" },
        { name: t("title"), path: "/academy/programs" },
      ])} />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
      />
      <section className="section">
        <Container>
          <ol className="border-y border-[var(--border-strong)]">
            {academyPrograms.map((program, index) => (
              <li key={program.id} className="border-b border-[var(--border-subtle)] last:border-b-0">
                <Link
                  href={`/academy/programs/${program.slug}`}
                  className="grid gap-5 py-8 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-start"
                >
                  <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[length:var(--text-h2)] font-semibold">
                      {shared(`programs.${program.id}`)}
                    </span>
                    <span className="mt-2 block max-w-[44rem] text-[var(--text-secondary)]">
                      {t(`items.${program.id}.summary`)}
                    </span>
                  </span>
                  <span className="text-[length:var(--text-small)] font-semibold">
                    {shared(`statuses.${program.status}`)}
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
