import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const principleKeys = ["security", "discipline", "longTerm", "responsible"] as const;

export async function TrustSection() {
  const t = await getTranslations("home.trust");

  return (
    <section className="section" aria-labelledby="trust-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="trust-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <div className="mt-12 grid border-y border-[var(--border-strong)] md:grid-cols-2 lg:grid-cols-4">
          {principleKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <article className="h-full border-b border-[var(--border-subtle)] py-7 md:px-6 md:odd:border-e lg:border-e lg:first:ps-0 lg:last:border-e-0 lg:last:pe-0">
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] secondary">
                  {t(`items.${key}.body`)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
