import { getTranslations } from "next-intl/server";
import { NovaDesktopFrame } from "@/components/brand/nova-desktop-frame";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";

export async function NovaChapterSection() {
  const t = await getTranslations("home.nova");

  return (
    <section
      className="section relative overflow-hidden"
      aria-labelledby="nova-chapter-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_20%,var(--hero-glow),transparent_70%)]"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <Reveal>
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={<span id="nova-chapter-title">{t("title")}</span>}
              description={t("body")}
            />
            <p className="mt-5 max-w-xl text-[length:var(--text-small)] text-[var(--text-secondary)]">
              {t("supporting")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/nova">{t("primaryCta")}</ButtonLink>
              <ButtonLink href="/nova#vision" variant="secondary">
                {t("secondaryCta")}
              </ButtonLink>
              <StatusPill>{t("status")}</StatusPill>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <NovaDesktopFrame scene="hero" priority />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
