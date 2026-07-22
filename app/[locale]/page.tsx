import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AetherHero } from "@/components/hero/aether-hero";
import { CareersPreviewSection } from "@/components/sections/careers-preview-section";
import { CloudSecuritySection } from "@/components/sections/cloud-security-section";
import { DevelopersSection } from "@/components/sections/developers-section";
import { EcosystemSection } from "@/components/sections/ecosystem-section";
import { EnterpriseSection } from "@/components/sections/enterprise-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { IntelligenceSection } from "@/components/sections/intelligence-section";
import { IntroSection } from "@/components/sections/intro-section";
import { LabsSection } from "@/components/sections/labs-section";
import { NewsroomPreviewSection } from "@/components/sections/newsroom-preview-section";
import { NovaChapterSection } from "@/components/sections/nova-chapter-section";
import { TrustSection } from "@/components/sections/trust-section";
import { WorkSection } from "@/components/sections/work-section";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return buildPageMetadata(locale, t("title"), t("description"), "/");
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) {
    setRequestLocale(locale);
  }

  return (
    <>
      <AetherHero />
      <IntroSection />
      <EcosystemSection />
      <NovaChapterSection />
      <IntelligenceSection />
      <WorkSection />
      <CloudSecuritySection />
      <DevelopersSection />
      <EnterpriseSection />
      <LabsSection />
      <TrustSection />
      <NewsroomPreviewSection />
      <CareersPreviewSection />
      <FinalCtaSection />
    </>
  );
}
