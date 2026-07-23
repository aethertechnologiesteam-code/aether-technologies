import type { Metadata } from "next";
import {
  buildCapabilityMetadata,
  CapabilityPage,
} from "@/components/corporate/capability-page";
import { setRequestLocale } from "next-intl/server";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildCapabilityMetadata(locale, "artificialIntelligence");
}

export default async function ArtificialIntelligencePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CapabilityPage locale={locale} id="artificialIntelligence" />;
}
