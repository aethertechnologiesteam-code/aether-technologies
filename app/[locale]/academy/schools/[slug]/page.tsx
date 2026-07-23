import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SchoolDetail } from "@/components/academy/school-detail";
import { academySchoolBySlug, academySchools } from "@/data/academy";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale; slug: string }> {
  return locales.flatMap((locale) =>
    academySchools.map((school) => ({ locale, slug: school.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const school = academySchoolBySlug[slug];
  if (!school) notFound();
  const t = await getTranslations({
    locale,
    namespace: "meta.academy.schoolDetail",
  });
  return buildPageMetadata(
    locale,
    t(`items.${school.id}.title`),
    t(`items.${school.id}.description`),
    `/academy/schools/${school.slug}`,
  );
}

export default async function AcademySchoolPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const school = academySchoolBySlug[slug];
  if (!school) notFound();
  setRequestLocale(locale);
  const common = await getTranslations("common");
  const shared = await getTranslations("academy.shared");

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [
        { name: common("home"), path: "" },
        { name: shared("academy"), path: "/academy" },
        { name: shared("schoolsLabel"), path: "/academy/schools" },
        {
          name: shared(`schools.${school.id}`),
          path: `/academy/schools/${school.slug}`,
        },
      ])} />
      <SchoolDetail school={school} />
    </>
  );
}
