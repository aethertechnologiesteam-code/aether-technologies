import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { isLocale } from "@/lib/i18n/config";

type PageProps = {
  params: Promise<{ locale: string; rest: string[] }>;
};

export default async function LocalizedNotFoundRoute({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  notFound();
}
