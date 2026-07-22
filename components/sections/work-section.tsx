import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";

const appKeys = [
  "write",
  "sheets",
  "present",
  "mail",
  "teams",
  "projects",
] as const;

export async function WorkSection() {
  const t = await getTranslations("home.work");

  return (
    <section className="section" aria-labelledby="work-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="work-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-10 max-w-[42rem]">
          <p className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] tracking-[-0.02em] text-[var(--text)]">
            {t("workflow.title")}
          </p>
          <p className="mt-3 text-[length:var(--text-body-lg)] secondary">
            {t("workflow.body")}
          </p>
        </Reveal>

        <ul className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {appKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 py-5">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-[-0.02em] text-[var(--text)]">
                    {t(`apps.${key}.title`)}
                  </p>
                  <p className="mt-1 text-[length:var(--text-body)] secondary">
                    {t(`apps.${key}.body`)}
                  </p>
                </div>
                <StatusPill>{t(`apps.${key}.status`)}</StatusPill>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.12} className="mt-8">
          <ButtonLink href="/products#work" variant="secondary">
            {t("cta")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
