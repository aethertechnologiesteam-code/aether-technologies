import type { Metadata } from "next";
import { buildAcademyPageMetadata } from "@/components/academy/academy-page-metadata";
import { AcademySupportingPage } from "@/components/academy/supporting-page";

type PageProps = { params: Promise<{ locale: string }> };
const path = "/academy/professional-training";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildAcademyPageMetadata(locale, "professionalTraining", path);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <AcademySupportingPage locale={locale} pageId="professionalTraining" />;
}
