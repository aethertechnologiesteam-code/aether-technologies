import type { Metadata } from "next";
import { buildAcademyPageMetadata } from "@/components/academy/academy-page-metadata";
import { FaqPage } from "@/components/academy/faq-page";

type PageProps = { params: Promise<{ locale: string }> };
const path = "/academy/faq";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildAcademyPageMetadata(locale, "faq", path);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <FaqPage locale={locale} />;
}
