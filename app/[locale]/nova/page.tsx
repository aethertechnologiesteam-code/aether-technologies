import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DeveloperInterestForm } from "@/components/forms/developer-interest-form";
import { NovaHero } from "@/components/hero/nova-hero";
import { HeroEnvironment } from "@/components/hero/hero-environment";
import { Reveal } from "@/components/motion/reveal";
import { NovaChapter } from "@/components/sections/nova-chapter";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.nova" });
  return buildPageMetadata(locale, t("title"), t("description"), "/nova");
}

const pillarKeys = [
  "desktop",
  "semantic",
  "suite",
  "broker",
  "routing",
  "ecosystem",
] as const;

const faqKeys = ["q1", "q2", "q3"] as const;

export default async function NovaPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("novaPage");

  return (
    <>
      <NovaHero />

      <section id="vision" className="section-compact scroll-mt-28 bg-[var(--bg)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("intro.title")} description={t("intro.body")} />
            <p className="mt-5 max-w-[40rem] text-[length:var(--text-body)] leading-[1.7] text-[var(--text-secondary)]">
              {t("definition.body")}
            </p>
          </Reveal>
        </Container>
      </section>

      <NovaChapter
        id="desktop"
        title={t("desktop.title")}
        description={t("desktop.body")}
        scene="launcher"
        caption={t("desktop.title")}
        visualPosition="end"
        band
      />

      <NovaChapter
        id="nova-ai"
        title={t("ai.title")}
        description={t("ai.body")}
        scene="assistant"
        caption={t("ai.title")}
        visualPosition="start"
      />

      <NovaChapter
        id="productivity"
        title={t("productivity.title")}
        description={t("productivity.body")}
        scene="productivity"
        caption={t("productivity.title")}
        visualPosition="end"
        band
      />

      <NovaChapter
        id="multitasking"
        title={t("multitasking.title")}
        description={t("multitasking.body")}
        scene="multitasking"
        caption={t("multitasking.title")}
        visualPosition="start"
      />

      <NovaChapter
        id="personalization"
        title={t("personalization.title")}
        description={t("personalization.body")}
        scene="settings"
        caption={t("personalization.title")}
        visualPosition="end"
        band
      />

      <section id="security" className="section-compact scroll-mt-28 bg-[var(--bg)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("security.title")}
              description={t("security.body")}
            />
            <div className="mt-6">
              <ButtonLink href="/security" variant="secondary">
                {t("cta.security")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section
        id="platform"
        className="section-chapter scroll-mt-28 bg-[var(--bg-soft)]"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <SectionHeading
                title={t("store.title")}
                description={t("store.body")}
              />
            </Reveal>
            <Reveal delay={0.05}>
              <SectionHeading
                title={t("developers.title")}
                description={t("developers.body")}
              />
              <div className="mt-6">
                <ButtonLink href="/developers" variant="secondary">
                  {t("cta.technology")}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="architecture" className="section-chapter scroll-mt-28 bg-[var(--bg)]">
        <Container>
          <Reveal>
            <SectionHeading
              title={t("pillars.title")}
              description={t("enterprise.body")}
            />
          </Reveal>
          <div className="mt-8 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {pillarKeys.map((key) => (
              <article key={key} className="capability-item">
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold tracking-[-0.02em]">
                  {t(`pillars.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[length:var(--text-small)] leading-[1.65] text-[var(--text-secondary)]">
                  {t(`pillars.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="enterprise" className="section-compact scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("enterprise.title")}
              description={t("enterprise.body")}
            />
          </Reveal>
        </Container>
      </section>

      <section id="status" className="section-chapter scroll-mt-28 bg-[var(--bg)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <SectionHeading
                title={t("hardware.title")}
                description={t("hardware.body")}
              />
              <div className="mt-8">
                <SectionHeading
                  title={t("requirements.title")}
                  description={t("requirements.body")}
                />
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <SectionHeading
                title={t("roadmap.title")}
                description={t("roadmap.body")}
              />
              <p className="mt-4 text-[length:var(--text-small)] text-[var(--warning)]">
                {t("thesis.notClaimed")}
              </p>
              <div className="mt-6">
                <ButtonLink href="/roadmap" variant="secondary">
                  {t("cta.roadmap")}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="waitlist" className="section-chapter scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("waitlist.title")}
              description={t("waitlist.body")}
            />
            <div className="mt-8">
              <DeveloperInterestForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="faq" className="section-compact scroll-mt-28 bg-[var(--bg)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("faq.title")} />
          </Reveal>
          <div className="mt-8 space-y-0">
            {faqKeys.map((key) => (
              <Reveal key={key}>
                <article className="border-b border-[var(--border-subtle)] py-6 first:pt-0">
                  <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold tracking-[-0.02em]">
                    {t(`faq.items.${key}.question`)}
                  </h3>
                  <p className="mt-2 max-w-[40rem] text-[length:var(--text-body)] leading-[1.7] text-[var(--text-secondary)]">
                    {t(`faq.items.${key}.answer`)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-chapter">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-12 sm:px-10 sm:py-14">
              <HeroEnvironment intensity="soft" className="opacity-60" />
              <div className="relative max-w-2xl">
                <SectionHeading
                  title={t("finalCta.title")}
                  description={t("finalCta.body")}
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/">{t("finalCta.primary")}</ButtonLink>
                  <ButtonLink href="/developers" variant="secondary">
                    {t("finalCta.secondary")}
                  </ButtonLink>
                  <ButtonLink href="/applications" variant="ghost">
                    {t("cta.applications")}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
