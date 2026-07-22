import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/lib/i18n/navigation";

const trustItems = [
  { key: "privacy", href: "/privacy" },
  { key: "security", href: "/security" },
  { key: "responsibleAi", href: "/responsible-ai" },
  { key: "accessibility", href: "/accessibility" },
  { key: "sustainability", href: "/sustainability" },
  { key: "transparency", href: "/about" },
] as const;

export async function TrustSection() {
  const t = await getTranslations("home.trust");
  const tCommon = await getTranslations("common");

  return (
    <section className="section bg-[var(--bg-soft)]" aria-labelledby="trust-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="trust-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map(({ key, href }, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <Link
                href={href}
                className="group flex h-full flex-col bg-[var(--bg-elevated)] px-5 py-6 transition-colors hover:bg-[var(--bg-soft)]"
              >
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 flex-1 text-[length:var(--text-body)] secondary">
                  {t(`items.${key}.body`)}
                </p>
                <span className="mt-4 inline-flex text-[length:var(--text-small)] font-semibold text-[var(--accent)] underline-offset-4 group-hover:underline">
                  {tCommon("learnMore")}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
