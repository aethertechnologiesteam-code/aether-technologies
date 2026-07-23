import type { Metadata } from "next";
import { buildAcademyPageMetadata } from "@/components/academy/academy-page-metadata";
import { StudentProjectsPage } from "@/components/academy/student-projects-page";

type PageProps = { params: Promise<{ locale: string }> };
const path = "/academy/student-projects";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildAcademyPageMetadata(locale, "studentProjects", path);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <StudentProjectsPage locale={locale} />;
}
