import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProgramDetail } from "@/components/academy/program-detail";
import {
  academyProgramBySlug,
  academyPrograms,
} from "@/data/academy";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale; slug: string }> {
  return locales.flatMap((locale) =>
    academyPrograms.map((program) => ({ locale, slug: program.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const program = academyProgramBySlug[slug];
  if (!program) notFound();
  const t = await getTranslations({
    locale,
    namespace: "meta.academy.programDetail",
  });
  return buildPageMetadata(
    locale,
    t(`items.${program.id}.title`),
    t(`items.${program.id}.description`),
    `/academy/programs/${program.slug}`,
  );
}

export default async function AcademyProgramPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const program = academyProgramBySlug[slug];
  if (!program) notFound();
  setRequestLocale(locale);
  const common = await getTranslations("common");
  const shared = await getTranslations("academy.shared");

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [
        { name: common("home"), path: "" },
        { name: shared("academy"), path: "/academy" },
        { name: shared("programsLabel"), path: "/academy/programs" },
        {
          name: shared(`programs.${program.id}`),
          path: `/academy/programs/${program.slug}`,
        },
      ])} />
      <ProgramDetail locale={locale} program={program} />
    </>
  );
}
