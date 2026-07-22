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
  const t = await getTranslations({ locale, namespace: "meta.enterprise" });
  return buildPageMetadata(locale, t("title"), t("description"), "/enterprise");
}

const areaKeys = [
  "identity",
  "devices",
  "data",
  "ai",
  "apps",
  "audit",
] as const;

export default async function EnterprisePage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("enterprise");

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
        <Container>
          <Reveal>
            <SectionHeading title={t("areas.title")} />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {areaKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`areas.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`areas.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("commercial.title")}
              description={t("commercial.body")}
            />
          </Reveal>
        </Container>
      </section>

      <section className="section-tight">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">{t("cta.primary")}</ButtonLink>
            <ButtonLink href="/security" variant="secondary">
              {t("cta.secondary")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
