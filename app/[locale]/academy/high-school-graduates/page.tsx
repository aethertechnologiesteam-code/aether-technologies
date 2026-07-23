import type { Metadata } from "next";
import { buildAcademyPageMetadata } from "@/components/academy/academy-page-metadata";
import { AudiencePage } from "@/components/academy/audience-page";

type PageProps = { params: Promise<{ locale: string }> };
const path = "/academy/high-school-graduates";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildAcademyPageMetadata(locale, "highSchoolGraduates", path);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <AudiencePage locale={locale} audienceId="highSchoolGraduates" />;
}
