import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ThemeImage } from "@/components/brand/theme-image";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandAssets } from "@/lib/assets/registry";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return buildPageMetadata(locale, t("title"), t("description"), "/about");
}

const whatWeBuildKeys = [
  "nova",
  "intelligence",
  "work",
  "cloud",
  "security",
  "developers",
] as const;

const principleKeys = ["clarity", "systems", "trust", "ownership"] as const;

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("about");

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
            <p className="mt-2 text-[var(--text-muted)]">{t("hero.supporting")}</p>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("definition.title")} description={t("definition.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="mission" className="section scroll-mt-24">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("mission.title")} description={t("mission.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="vision" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("vision.title")} description={t("vision.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading
              title={t("whatWeBuild.title")}
              description={t("whatWeBuild.body")}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whatWeBuildKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`whatWeBuild.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`whatWeBuild.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container>
          <Reveal>
            <SectionHeading title={t("principles.title")} description={t("principles.body")} />
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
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

      <section id="story" className="section scroll-mt-24">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("story.title")} description={t("story.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="leadership" className="section-tight bg-[var(--bg-soft)] scroll-mt-24">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("leadership.title")} description={t("leadership.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("culture.title")} description={t("culture.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("research.title")} description={t("research.body")} />
            <div className="mt-8">
              <ButtonLink href="/research" variant="secondary">
                {t("research.cta")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("trust.title")} description={t("trust.body")} />
            <div className="mt-8">
              <ButtonLink href="/security" variant="secondary">
                {t("trust.cta")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("careersSection.title")} description={t("careersSection.body")} />
            <div className="mt-8">
              <ButtonLink href="/careers" variant="secondary">
                {t("careersSection.cta")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="partners" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("partners.title")} description={t("partners.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="brand" className="section-tight scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] p-8 sm:p-10">
              <ThemeImage
                lightSrc={brandAssets.aether.symbol.light}
                darkSrc={brandAssets.aether.symbol.dark}
                alt=""
                width={96}
                height={96}
                className="pointer-events-none absolute end-6 top-6 opacity-25"
              />
              <SectionHeading title={t("brand.title")} description={t("brand.body")} />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("contactSection.title")}
              description={t("contactSection.body")}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">{t("contactSection.cta")}</ButtonLink>
              <ButtonLink href="/nova" variant="secondary">
                {t("product.cta")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
