import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ApplicationDirectory } from "@/components/applications/application-directory";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.applications" });
  return buildPageMetadata(locale, t("title"), t("description"), "/applications");
}

export default async function ApplicationsPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("applications");

  return (
    <>
      <section className="section">
        <Container>
          <Reveal>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="display-l mt-4">{t("hero.title")}</h1>
            <p className="mt-4 max-w-[42rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {t("hero.subtitle")}
            </p>
            <StatusPill className="mt-6">{t("hero.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("intro.title")} description={t("intro.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <ApplicationDirectory />
        </Container>
      </section>

      <section className="section-tight">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/workflows">{t("cta.workflows")}</ButtonLink>
            <ButtonLink href="/nova-ai-os" variant="secondary">
              {t("cta.nova")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
