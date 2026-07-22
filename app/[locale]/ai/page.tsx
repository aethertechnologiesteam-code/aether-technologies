import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ThemeImage } from "@/components/brand/theme-image";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import { brandAssets } from "@/lib/assets/registry";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.aiPage" });
  return buildPageMetadata(locale, t("title"), t("description"), "/ai");
}

const capabilityKeys = ["understand", "create", "organize", "act"] as const;
const surfaceKeys = ["assistant", "agents", "studio", "models", "apis"] as const;

export default async function AiPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("aiPage");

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
            <SectionHeading
              title={t("capabilities.title")}
              description={t("capabilities.body")}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {capabilityKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`capabilities.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`capabilities.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("surfaces.title")} description={t("surfaces.body")} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {surfaceKeys.map((key) => (
                <li
                  key={key}
                  className="border-t border-[var(--border)] pt-3 font-[family-name:var(--font-display)] tracking-[-0.02em]"
                >
                  {t(`surfaces.items.${key}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] p-8 sm:p-10">
              <ThemeImage
                lightSrc={brandAssets.aether.symbol.light}
                darkSrc={brandAssets.aether.symbol.dark}
                alt=""
                width={120}
                height={120}
                className="pointer-events-none absolute end-6 top-6 opacity-20"
              />
              <SectionHeading title={t("responsible.title")} description={t("responsible.body")} />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/nova">{t("cta.primary")}</ButtonLink>
              <ButtonLink href="/security" variant="secondary">
                {t("cta.secondary")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
