import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AetherHero } from "@/components/hero/aether-hero";
import { AcademyPreviewSection } from "@/components/sections/academy-preview-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { CareersPreviewSection } from "@/components/sections/careers-preview-section";
import { EngineeringSection } from "@/components/sections/engineering-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { FocusAreasSection } from "@/components/sections/focus-areas-section";
import { InnovationPreviewSection } from "@/components/sections/innovation-preview-section";
import { IntroSection } from "@/components/sections/intro-section";
import { NewsroomPreviewSection } from "@/components/sections/newsroom-preview-section";
import { TrustSection } from "@/components/sections/trust-section";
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
      <CapabilitiesSection />
      <EngineeringSection />
      <FocusAreasSection />
      <TrustSection />
      <AcademyPreviewSection />
      <InnovationPreviewSection />
      <CareersPreviewSection />
      <NewsroomPreviewSection />
      <FinalCtaSection />
    </>
  );
}
