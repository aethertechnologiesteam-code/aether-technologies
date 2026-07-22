import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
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
  const t = await getTranslations({ locale, namespace: "meta.roadmap" });
  return buildPageMetadata(locale, t("title"), t("description"), "/roadmap");
}

const phaseKeys = ["0", "1", "2", "3", "4"] as const;

export default async function RoadmapPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("roadmap");

  return (
    <>
      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="display-l mt-4">{t("hero.title")}</h1>
            <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {t("hero.subtitle")}
            </p>
            <StatusPill className="mt-6">{t("hero.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("honesty.title")} description={t("honesty.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <ol className="space-y-0">
            {phaseKeys.map((key) => (
              <li key={key} className="border-t border-[var(--border)] py-8">
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {t(`phases.${key}.timing`)}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                  {t(`phases.${key}.name`)}
                </h2>
                <p className="mt-3 max-w-[42rem] text-[var(--text-secondary)]">
                  {t(`phases.${key}.summary`)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("risks.title")} description={t("risks.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">{t("cta.primary")}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {t("cta.secondary")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
