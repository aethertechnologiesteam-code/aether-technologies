import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandRichTags } from "@/lib/i18n/brand";

const pointKeys = ["scope", "purpose", "approach"] as const;

export async function IntroSection() {
  const t = await getTranslations("home.intro");

  return (
    <section
      className="section relative border-b border-[var(--border-subtle)]"
      aria-labelledby="intro-title"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={<span id="intro-title">{t("title")}</span>}
              description={t.rich("body", brandRichTags)}
            />
            <p className="pull-statement mt-10">{t("pull")}</p>
          </Reveal>
          <dl className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {pointKeys.map((key) => (
              <div
                key={key}
                className="grid gap-2 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-8"
              >
                <dt className="text-[length:var(--text-small)] font-semibold text-[var(--text-primary)]">
                  {t(`items.${key}.title`)}
                </dt>
                <dd className="m-0 max-w-[36rem] text-[var(--text-secondary)]">
                  {t(`items.${key}.body`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
