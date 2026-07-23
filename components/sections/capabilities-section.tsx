import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandRichTags } from "@/lib/i18n/brand";
import { Link } from "@/lib/i18n/navigation";

const capabilities = [
  { key: "artificialIntelligence", href: "/artificial-intelligence" },
  { key: "softwareEngineering", href: "/software-engineering" },
  { key: "cloudInfrastructure", href: "/cloud-infrastructure" },
  { key: "cybersecurity", href: "/cybersecurity" },
  { key: "dataAnalytics", href: "/data-analytics" },
  { key: "enterpriseTechnology", href: "/enterprise-technology" },
  { key: "researchDevelopment", href: "/research" },
  { key: "developerPlatforms", href: "/developer-platforms" },
] as const;

export async function CapabilitiesSection() {
  const t = await getTranslations("home.capabilities");
  const tCommon = await getTranslations("common");

  return (
    <section className="section section-warm" aria-labelledby="capabilities-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="capabilities-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <div className="mt-12 border-y border-[var(--border-subtle)]">
          {capabilities.map(({ key, href }, index) => (
            <article
              key={key}
              className="capability-row border-b border-[var(--border-subtle)] last:border-b-0"
            >
              <Link
                href={href}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] md:grid-cols-[2.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8 md:py-8"
              >
                <span
                  aria-hidden="true"
                  className="pt-1 font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {t(`items.${key}.title`)}
                </h3>
                <div className="col-span-2 md:col-span-1 md:col-start-3">
                  <p className="max-w-[36rem] text-[var(--text-secondary)]">
                    {t.rich(`items.${key}.body`, brandRichTags)}
                  </p>
                  <span className="capability-row__action">
                    {tCommon("learnMore")}
                    <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <Reveal className="mt-10">
          <ButtonLink href="/what-we-do">{tCommon("viewAll")}</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
