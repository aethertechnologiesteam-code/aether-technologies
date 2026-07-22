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
  const t = await getTranslations({ locale, namespace: "meta.technology" });
  return buildPageMetadata(locale, t("title"), t("description"), "/technology");
}

const layerKeys = ["hal", "services", "fabric", "runtime", "shell"] as const;
const fabricKeys = [
  "intent",
  "context",
  "router",
  "planner",
  "broker",
  "provenance",
] as const;

export default async function TechnologyPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("technology");

  return (
    <>
      <section className="section">
        <Container variant="tech">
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
        <Container variant="tech">
          <Reveal>
            <SectionHeading title={t("layers.title")} description={t("layers.body")} />
          </Reveal>
          <div className="mt-10 space-y-0">
            {layerKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`layers.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`layers.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="intelligence" className="section scroll-mt-[calc(var(--header-h)+1rem)]">
        <Container variant="tech">
          <Reveal>
            <SectionHeading
              title={t("intelligence.title")}
              description={t("intelligence.body")}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {fabricKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`intelligence.components.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`intelligence.components.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="tech">
          <Reveal>
            <SectionHeading title={t("files.title")} description={t("files.body")} />
          </Reveal>
        </Container>
      </section>

      <section
        id="compatibility"
        className="section scroll-mt-[calc(var(--header-h)+1rem)]"
      >
        <Container variant="tech">
          <Reveal>
            <SectionHeading
              title={t("compatibility.title")}
              description={t("compatibility.body")}
            />
            <p className="mt-4 form-hint">{t("compatibility.note")}</p>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/security">{t("cta.security")}</ButtonLink>
            <ButtonLink href="/developers" variant="secondary">
              {t("cta.developers")}
            </ButtonLink>
            <ButtonLink href="/nova-ai-os" variant="secondary">
              {t("cta.nova")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
