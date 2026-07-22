import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const principleKeys = [
  "intelligent",
  "connected",
  "secure",
  "humanCentered",
] as const;

export async function IntroSection() {
  const t = await getTranslations("home.intro");

  return (
    <section
      className="section post-hero-section relative"
      aria-labelledby="intro-title"
    >
      <Container variant="editorial">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="intro-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>
        <ol className="mt-12 divide-y divide-[var(--border)]">
          {principleKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.05}>
              <li className="grid grid-cols-[auto_1fr] gap-x-6 py-7">
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-mono)] pt-0.5 text-[length:var(--text-caption)] text-[var(--text-muted)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[clamp(1.15rem,2vw,1.45rem)] tracking-[-0.02em] text-[var(--text)]">
                    {t(`items.${key}.title`)}
                  </p>
                  <p className="mt-2 max-w-[36rem] text-[length:var(--text-body)] secondary">
                    {t(`items.${key}.body`)}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
