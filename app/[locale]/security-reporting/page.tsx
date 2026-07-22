import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.securityReporting" });
  return buildPageMetadata(
    locale,
    t("title"),
    t("description"),
    "/security-reporting",
  );
}

export default async function SecurityReportingPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("securityReportingPage");

  return (
    <section className="section">
      <Container variant="editorial">
        <Reveal>
          <p className="eyebrow">{t("hero.eyebrow")}</p>
          <h1 className="display-l mt-4">{t("hero.title")}</h1>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("hero.subtitle")}
          </p>
          <StatusPill className="mt-6">{t("status")}</StatusPill>
          <p className="mt-8 text-[var(--text-secondary)]">{t("body")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">{t("cta")}</ButtonLink>
            <ButtonLink href="/security" variant="secondary">
              {t("ctaSecondary")}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
