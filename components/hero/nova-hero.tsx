"use client";

import { useTranslations } from "next-intl";
import { NovaDesktopFrame } from "@/components/brand/nova-desktop-frame";
import { NovaAtmosphere } from "@/components/hero/nova-atmosphere";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";

/**
 * Product-focused Nova hero — distinct from the homepage starfield.
 * Large system visual (~56%) with editorial copy (~44%) and restrained atmosphere.
 */
export function NovaHero() {
  const t = useTranslations("novaPage");

  return (
    <section
      aria-labelledby="nova-hero-title"
      className="nova-hero relative isolate min-h-[calc(100svh-var(--header-h))] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <NovaAtmosphere />
        <div className="nova-hero-veil absolute inset-0" />
        <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-[28%]" />
      </div>

      <Container className="relative z-10 flex min-h-[calc(100svh-var(--header-h))] items-center py-16 lg:py-20">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-12 xl:gap-14">
          <Reveal className="nova-hero-copy order-1 max-w-[34rem]">
            <p className="eyebrow text-[var(--hero-fg-muted)]">{t("hero.eyebrow")}</p>
            <h1
              id="nova-hero-title"
              className="display-l mt-4 text-[var(--hero-fg)]"
            >
              {t("hero.title")}
            </h1>
            <p className="mt-4 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] tracking-[-0.02em] text-[var(--hero-fg)]">
              {t("hero.tagline")}
            </p>
            <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.7] text-[var(--hero-fg-secondary)]">
              {t("hero.subtitle")}
            </p>

            <StatusPill className="mt-7 border-[color:var(--hero-pill-border)] bg-[var(--hero-pill-bg)] text-[var(--hero-fg-secondary)]">
              {t("hero.status")}
            </StatusPill>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#architecture" variant="primary" className="min-h-11 px-5">
                {t("hero.primaryCta")}
              </ButtonLink>
              <ButtonLink
                href="#waitlist"
                variant="secondary"
                className="hero-btn-secondary min-h-11 px-5"
              >
                {t("hero.secondaryCta")}
              </ButtonLink>
            </div>
          </Reveal>

          <div className="order-2 min-w-0 opacity-100">
            <NovaDesktopFrame
              scene="hero"
              priority
              size="hero"
              className="nova-hero-frame mx-auto w-full max-w-none"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
