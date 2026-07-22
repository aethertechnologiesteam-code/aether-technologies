"use client";

import { useTranslations } from "next-intl";
import { HeroEnvironment } from "@/components/hero/hero-environment";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function AetherHero() {
  const t = useTranslations("home.hero");

  return (
    <section
      aria-labelledby="aether-hero-title"
      className="hero-stage hero-stage--cosmic relative isolate min-h-[calc(100svh-var(--header-h))] overflow-hidden"
    >
      <HeroEnvironment intensity="hero" />

      <Container className="relative z-10 flex min-h-[calc(100svh-var(--header-h))] items-center pb-24 pt-20 lg:pb-28 lg:pt-24">
        <Reveal className="hero-copy max-w-[38rem]" y={14}>
          <p className="hero-brand font-[family-name:var(--font-display)] text-[clamp(1.4rem,2.8vw,1.95rem)] font-semibold tracking-[-0.035em] text-[var(--hero-fg)]">
            {t("eyebrow")}
          </p>

          <h1
            id="aether-hero-title"
            className="display-xl mt-6 max-w-[18ch] text-[var(--hero-fg)]"
          >
            {t("title")}
          </h1>

          <p className="mt-6 max-w-[32rem] text-[length:var(--text-body-lg)] leading-[1.72] text-[var(--hero-fg-secondary)]">
            {t("subtitle")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/about" variant="primary" className="min-h-11 px-5">
              {t("primaryCta")}
            </ButtonLink>
            <ButtonLink
              href="/nova"
              variant="secondary"
              className="hero-btn-secondary min-h-11 px-5"
            >
              {t("secondaryCta")}
            </ButtonLink>
          </div>

          <p className="mt-8 text-[length:var(--text-caption)] uppercase tracking-[0.14em] text-[var(--hero-fg-muted)]">
            {t("status")}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
