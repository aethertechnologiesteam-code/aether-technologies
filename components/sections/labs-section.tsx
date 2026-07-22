import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";

const themeKeys = [
  "adaptiveComputing",
  "privateIntelligence",
  "connectedEnvironments",
] as const;

export async function LabsSection() {
  const t = await getTranslations("home.labs");

  return (
    <section className="section" aria-labelledby="labs-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="labs-title">{t("title")}</span>}
            description={t("body")}
          />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <StatusPill>{t("status")}</StatusPill>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-0 md:grid-cols-3 md:divide-x md:divide-[var(--border)]">
          {themeKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.06}>
              <article className="border-t border-[var(--border)] py-6 md:border-t-0 md:px-6 md:first:ps-0 md:last:pe-0">
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {t(`themes.${key}.title`)}
                </h3>
                <p className="mt-3 secondary">{t(`themes.${key}.body`)}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/research#labs">{t("cta")}</ButtonLink>
          <ButtonLink href="/research" variant="secondary">
            {t("ctaSecondary")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
