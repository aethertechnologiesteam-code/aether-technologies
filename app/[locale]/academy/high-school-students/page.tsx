import type { Metadata } from "next";
import { AudiencePage } from "@/components/academy/audience-page";
import { buildAcademyPageMetadata } from "@/components/academy/academy-page-metadata";

type PageProps = { params: Promise<{ locale: string }> };
const path = "/academy/high-school-students";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildAcademyPageMetadata(locale, "highSchoolStudents", path);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <AudiencePage locale={locale} audienceId="highSchoolStudents" />;
}
