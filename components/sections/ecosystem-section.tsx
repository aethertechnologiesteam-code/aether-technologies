import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/lib/i18n/navigation";

const areaKeys = [
  "os",
  "ai",
  "cloud",
  "productivity",
  "security",
  "developerPlatform",
] as const;

const areaHrefs: Record<(typeof areaKeys)[number], string> = {
  os: "/nova",
  ai: "/ai",
  cloud: "/products#cloud",
  productivity: "/products#work",
  security: "/products#security",
  developerPlatform: "/developers",
};

export async function EcosystemSection() {
  const t = await getTranslations("home.ecosystem");
  const tCommon = await getTranslations("common");

  return (
    <section
      className="section section-band"
      aria-labelledby="ecosystem-title"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="ecosystem-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areaKeys.map((key, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <article
                className={`flex h-full flex-col border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-[border-color,background] duration-[var(--motion-fast)] hover:border-[color-mix(in_oklab,var(--accent)_28%,var(--border))] ${
                  key === "os" || key === "developerPlatform"
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 flex-1 text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
                  {t(`items.${key}.body`)}
                </p>
                <Link
                  href={areaHrefs[key]}
                  className="mt-6 inline-flex text-[length:var(--text-small)] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  {tCommon("learnMore")}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
