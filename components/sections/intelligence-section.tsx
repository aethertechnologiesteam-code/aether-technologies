import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const capabilityKeys = ["understand", "create", "organize", "act"] as const;

function IntelligenceAbstractVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-square max-w-md overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)] lg:ms-auto"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,var(--hero-glow),transparent_55%)]" />
      {[18, 32, 46, 60, 74].map((top) => (
        <div
          key={top}
          className="absolute inset-x-[12%] h-px bg-[var(--border)]"
          style={{ top: `${top}%` }}
        />
      ))}
      {[22, 42, 62].map((left) => (
        <div
          key={left}
          className="absolute inset-y-[12%] w-px bg-[var(--border)]"
          style={{ left: `${left}%` }}
        />
      ))}
      <div className="absolute left-[22%] top-[32%] h-[28%] w-[38%] rounded-[var(--radius-sm)] border border-[color-mix(in_oklab,var(--accent)_35%,var(--border))] bg-[color-mix(in_oklab,var(--accent)_6%,var(--bg-soft))]" />
      <div className="absolute bottom-[18%] right-[14%] h-[22%] w-[30%] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-soft)]" />
      <div className="absolute left-[42%] top-[18%] h-2 w-2 rounded-full bg-[var(--accent)] opacity-70" />
      <div className="absolute bottom-[28%] left-[18%] h-2 w-2 rounded-full border border-[var(--accent)]" />
    </div>
  );
}

export async function IntelligenceSection() {
  const t = await getTranslations("home.intelligence");

  return (
    <section className="section bg-[var(--bg-soft)]" aria-labelledby="intelligence-title">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={t("eyebrow")}
                title={<span id="intelligence-title">{t("title")}</span>}
                description={t("body")}
              />
            </Reveal>
            <dl className="mt-10 divide-y divide-[var(--border)]">
              {capabilityKeys.map((key, index) => (
                <Reveal key={key} delay={index * 0.05}>
                  <div className="grid grid-cols-[auto_1fr] gap-x-5 py-5">
                    <dt className="font-[family-name:var(--font-mono)] pt-0.5 text-[length:var(--text-caption)] text-[var(--text-muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </dt>
                    <dd>
                      <p className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                        {t(`items.${key}.title`)}
                      </p>
                      <p className="mt-2 secondary">{t(`items.${key}.body`)}</p>
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-[36rem] border-s-2 border-[var(--border)] ps-4 text-[length:var(--text-body-lg)] secondary">
                {t("responsibility")}
              </p>
              <div className="mt-8">
                <ButtonLink href="/ai" variant="secondary">
                  {t("cta")}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:pt-8">
            <IntelligenceAbstractVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
