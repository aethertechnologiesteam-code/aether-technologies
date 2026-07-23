import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyApplicationForm } from "@/components/academy/academy-application-form";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "meta.academy.apply",
  });
  return buildPageMetadata(
    locale,
    t("title"),
    t("description"),
    "/academy/apply",
  );
}

export default async function AcademyApplyPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("academy.apply");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: t("breadcrumb.home"), path: "" },
          { name: t("breadcrumb.academy"), path: "/academy" },
          { name: t("breadcrumb.current"), path: "/academy/apply" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
      />
      <section className="section" aria-label={t("formSectionLabel")}>
        <Container variant="editorial">
          <AcademyApplicationForm />
        </Container>
      </section>
    </>
  );
}
