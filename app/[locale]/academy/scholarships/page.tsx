import type { Metadata } from "next";
import { buildAcademyPageMetadata } from "@/components/academy/academy-page-metadata";
import { ScholarshipsPage } from "@/components/academy/scholarships-page";

type PageProps = { params: Promise<{ locale: string }> };
const path = "/academy/scholarships";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildAcademyPageMetadata(locale, "scholarships", path);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <ScholarshipsPage locale={locale} />;
}
