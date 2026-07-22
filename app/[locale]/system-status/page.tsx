import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StubPage } from "@/components/ui/stub-page";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.systemStatus" });
  return buildPageMetadata(locale, t("title"), t("description"), "/system-status");
}

export default async function SystemStatusPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("stubs.systemStatus");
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
        { href: "/support", label: t("cta.support") },
        { href: "/support#status", label: t("cta.status") },
      ]}
    />
  );
}
