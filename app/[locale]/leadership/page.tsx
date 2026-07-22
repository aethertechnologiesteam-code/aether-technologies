import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StubPage } from "@/components/ui/stub-page";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.leadership" });
  return buildPageMetadata(locale, t("title"), t("description"), "/leadership");
}

export default async function LeadershipPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("stubs.leadership");
  const shared = await getTranslations("stubs.shared");

  return (
    <StubPage
      eyebrow={shared("eyebrow")}
      title={t("title")}
      body={t("body")}
      status={t("status")}
      nextTitle={shared("nextTitle")}
      nextBody={shared("nextBody")}
      links={[
        { href: "/about#leadership", label: t("cta.about") },
        { href: "/careers", label: t("cta.careers") },
      ]}
    />
  );
}
