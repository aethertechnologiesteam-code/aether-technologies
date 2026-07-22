import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";

const disciplineKeys = [
  "softwareEngineering",
  "aiAndMachineLearning",
  "cybersecurity",
  "cloudEngineering",
  "productDesign",
  "uiAndUx",
  "research",
  "businessAndOperations",
] as const;

export async function CareersPreviewSection() {
  const t = await getTranslations("home.careers");

  return (
    <section className="section bg-[var(--bg-soft)]" aria-labelledby="careers-preview-title">
      <Container variant="editorial">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="careers-preview-title">{t("title")}</span>}
            description={t("body")}
          />
          <StatusPill className="mt-6">{t("status")}</StatusPill>
        </Reveal>

        <ul className="mt-10 divide-y divide-[var(--border)]">
          {disciplineKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <li className="py-5">
                <p className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {t(`disciplines.${key}.title`)}
                </p>
                <p className="mt-2 secondary">{t(`disciplines.${key}.body`)}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.12} className="mt-8">
          <p className="max-w-[36rem] muted">{t("note")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/careers">{t("ctaPrimary")}</ButtonLink>
            <ButtonLink href="/careers#talent" variant="secondary">
              {t("ctaSecondary")}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
