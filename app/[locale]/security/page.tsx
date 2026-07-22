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
  const t = await getTranslations({ locale, namespace: "meta.security" });
  return buildPageMetadata(locale, t("title"), t("description"), "/security");
}

const modelKeys = ["outside", "broker", "ladder", "zones"] as const;
const privacyKeys = ["local", "memory", "training", "activity"] as const;

export default async function SecurityPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("security");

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
            <SectionHeading title={t("disclaimer.title")} description={t("disclaimer.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading title={t("model.title")} />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {modelKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`model.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`model.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("privacy.title")} description={t("privacy.body")} />
          </Reveal>
          <ul className="mt-8 space-y-3">
            {privacyKeys.map((key) => (
              <li
                key={key}
                className="border-s-2 border-[var(--accent)] ps-4 text-[var(--text-secondary)]"
              >
                {t(`privacy.items.${key}`)}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("enterprise.title")}
              description={t("enterprise.body")}
            />
          </Reveal>
        </Container>
      </section>

      <section id="reporting" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("reporting.title")}
              description={t("reporting.body")}
            />
            <StatusPill className="mt-6">{t("reporting.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight">
        <Container>
          <Reveal>
            <SectionHeading title={t("cta.title")} />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/technology">{t("cta.technology")}</ButtonLink>
              <ButtonLink href="/enterprise" variant="secondary">
                {t("cta.enterprise")}
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                {t("cta.contact")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
