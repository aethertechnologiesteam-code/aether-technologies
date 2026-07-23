import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  buildCapabilityMetadata,
  CapabilityPage,
} from "@/components/corporate/capability-page";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildCapabilityMetadata(locale, "enterpriseTechnology");
}

export default async function EnterpriseTechnologyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CapabilityPage locale={locale} id="enterpriseTechnology" />;
}
