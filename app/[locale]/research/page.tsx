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
  const t = await getTranslations({ locale, namespace: "meta.research" });
  return buildPageMetadata(locale, t("title"), t("description"), "/research");
}

const principleKeys = ["metrics", "trust", "eval", "privacy"] as const;
const themeKeys = ["fabric", "action", "semantic"] as const;

export default async function ResearchPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("research");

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

      <section id="labs" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("labs.title")} description={t("labs.body")} />
            <StatusPill className="mt-6">{t("labs.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section id="responsible-ai" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("responsibleAi.title")} description={t("responsibleAi.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container>
          <Reveal>
            <SectionHeading title={t("principles.title")} />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {principleKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`principles.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`principles.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="future-computing" className="section scroll-mt-28">
        <Container>
          <Reveal>
            <SectionHeading title={t("futureComputing.title")} description={t("futureComputing.body")} />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {themeKeys.map((key) => (
              <article key={key} className="capability-item">
                <StatusPill>{t(`themes.items.${key}.direction`)}</StatusPill>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`themes.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`themes.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="security" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("securityResearch.title")}
              description={t("securityResearch.body")}
            />
          </Reveal>
        </Container>
      </section>

      <section id="accessibility" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("accessibility.title")} description={t("accessibility.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="sustainability" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("sustainability.title")} description={t("sustainability.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="publications" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("publications.title")} description={t("publications.body")} />
            <p className="mt-4 text-[var(--text-secondary)]">{t("open.body")}</p>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/roadmap">{t("cta.roadmap")}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {t("cta.contact")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
