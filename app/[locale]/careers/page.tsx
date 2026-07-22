import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TalentNetworkForm } from "@/components/forms/talent-network-form";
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
  const t = await getTranslations({ locale, namespace: "meta.careers" });
  return buildPageMetadata(locale, t("title"), t("description"), "/careers");
}

const disciplineKeys = [
  "systems",
  "intelligence",
  "security",
  "design",
  "applications",
  "product",
] as const;

export default async function CareersPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("careers");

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
            <SectionHeading title={t("intro.title")} description={t("intro.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading title={t("disciplines.title")} />
            <p className="mt-2 form-hint">{t("status.planned")}</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {disciplineKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`disciplines.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`disciplines.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("openings.title")} description={t("openings.empty")} />
            <StatusPill className="mt-4">{t("openings.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section id="talent" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("form.title")} />
            <StatusPill className="mt-4">{t("openings.networkLabel")}</StatusPill>
            <div className="mt-8">
              <TalentNetworkForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("note.title")} description={t("note.body")} />
            <div className="mt-8">
              <ButtonLink href="/contact">{t("openings.cta")}</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
