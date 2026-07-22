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
  const t = await getTranslations({ locale, namespace: "meta.newsroom" });
  return buildPageMetadata(locale, t("title"), t("description"), "/newsroom");
}

const articleKeys = ["1", "2", "3"] as const;

export default async function NewsroomPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("newsroom");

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
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("notice.title")} description={t("notice.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {articleKeys.map((key, index) => (
              <Reveal key={key} delay={index * 0.05}>
                <li className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                      {t(`articles.${key}.date`)}
                    </p>
                    <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em]">
                      {t(`articles.${key}.title`)}
                    </h2>
                    <p className="mt-2 text-[var(--text-secondary)]">
                      {t(`articles.${key}.excerpt`)}
                    </p>
                  </div>
                  <StatusPill className="sm:mt-6">
                    {t(`articles.${key}.status`)}
                  </StatusPill>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("press.title")} description={t("press.body")} />
            <div className="mt-8">
              <ButtonLink href="/contact">{t("press.cta")}</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
