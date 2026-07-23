import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const pillarKeys = ["architecture", "trust", "craft"] as const;

export async function EngineeringSection() {
  const t = await getTranslations("home.engineering");

  return (
    <section className="section perspective-section" aria-labelledby="engineering-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:gap-20">
          <Reveal className="border-s-2 border-[var(--accent)] ps-6 sm:ps-9">
            <SectionHeading
              tone="inverse"
              eyebrow={t("eyebrow")}
              title={<span id="engineering-title">{t("title")}</span>}
              description={t("body")}
              className="max-w-[48rem]"
            />
          </Reveal>

          <ol className="divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]">
              {pillarKeys.map((key, index) => (
                <li key={key} className="grid grid-cols-[auto_1fr] gap-x-4 py-5">
                  <span
                    aria-hidden="true"
                    className="font-[family-name:var(--font-mono)] pt-1 text-[length:var(--text-caption)] text-[var(--text-muted)]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em]">
                      {t(`pillars.${key}.title`)}
                    </p>
                    <p className="mt-1.5 max-w-[32rem] text-[var(--text-secondary)]">
                      {t(`pillars.${key}.body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
        </div>
      </Container>
    </section>
  );
}
