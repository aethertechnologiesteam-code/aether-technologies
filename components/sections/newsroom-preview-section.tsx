import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import { Link } from "@/lib/i18n/navigation";

const articleKeys = ["1", "2", "3"] as const;

export async function NewsroomPreviewSection() {
  const t = await getTranslations("home.newsroom");

  return (
    <section className="section" aria-labelledby="newsroom-preview-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="newsroom-preview-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <ul className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {articleKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <li className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] font-semibold uppercase tracking-[0.06em] text-[var(--accent)]">
                      {t(`articles.${key}.category`)}
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                      {t(`articles.${key}.date`)}
                    </p>
                    <StatusPill>{t(`articles.${key}.status`)}</StatusPill>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {t(`articles.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-[var(--text-secondary)]">
                    {t(`articles.${key}.excerpt`)}
                  </p>
                </div>
                <Link
                  href="/newsroom"
                  className="shrink-0 text-[length:var(--text-small)] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  {t("readMore")}
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-8">
          <ButtonLink href="/newsroom" variant="secondary">
            {t("cta")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
