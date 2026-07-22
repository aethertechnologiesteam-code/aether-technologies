import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.products" });
  return buildPageMetadata(locale, t("title"), t("description"), "/products");
}

const familyConfig = [
  { key: "nova", href: "/nova", id: "nova" },
  { key: "intelligence", href: "/ai", id: "intelligence" },
  { key: "work", id: "work" },
  { key: "cloud", id: "cloud" },
  { key: "security", id: "security" },
  { key: "developers", href: "/developers", id: "developers" },
] as const;

const workItemKeys = ["write", "sheets", "present", "mail", "teams", "projects"] as const;
const cloudItemKeys = ["compute", "storage", "database", "aiCloud", "backup"] as const;

const cloudItemIds: Record<(typeof cloudItemKeys)[number], string> = {
  compute: "compute",
  storage: "storage",
  database: "database",
  aiCloud: "ai-cloud",
  backup: "backup",
};

export default async function ProductsPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("products");

  return (
    <>
      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="display-l mt-4">{t("hero.title")}</h1>
            <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {t("hero.subtitle")}
            </p>
            <StatusPill className="mt-6">{t("hero.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading
              title={t("hierarchy.title")}
              description={t("hierarchy.body")}
            />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="mt-2 grid gap-6 md:grid-cols-2">
            {familyConfig.map((family) => (
              <article
                key={family.key}
                id={family.id}
                className="capability-item scroll-mt-28"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                    {t(`families.${family.key}.title`)}
                  </h3>
                  <StatusPill>{t(`families.${family.key}.status`)}</StatusPill>
                </div>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`families.${family.key}.body`)}
                </p>

                {family.key === "work" ? (
                  <ul className="mt-4 grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                    {workItemKeys.map((itemKey) => (
                      <li
                        key={itemKey}
                        id={itemKey}
                        className="scroll-mt-28 bg-[var(--bg-elevated)] px-3 py-2 text-[length:var(--text-small)] text-[var(--text-secondary)]"
                      >
                        {t(`families.work.items.${itemKey}`)}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {family.key === "cloud" ? (
                  <ul className="mt-4 grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                    {cloudItemKeys.map((itemKey) => (
                      <li
                        key={itemKey}
                        id={cloudItemIds[itemKey]}
                        className="scroll-mt-28 bg-[var(--bg-elevated)] px-3 py-2 text-[length:var(--text-small)] text-[var(--text-secondary)]"
                      >
                        {t(`families.cloud.items.${itemKey}`)}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {"href" in family ? (
                  <div className="mt-4">
                    <ButtonLink href={family.href} variant="secondary">
                      {t(`families.${family.key}.cta`)}
                    </ButtonLink>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <div className="sr-only" aria-hidden>
        <span id="individuals" className="scroll-mt-28" />
        <span id="small-business" className="scroll-mt-28" />
        <span id="enterprise" className="scroll-mt-28" />
        <span id="education" className="scroll-mt-28" />
        <span id="developers" className="scroll-mt-28" />
        <span id="government" className="scroll-mt-28" />
        <span id="ai-transformation" className="scroll-mt-28" />
        <span id="modern-work" className="scroll-mt-28" />
        <span id="secure-computing" className="scroll-mt-28" />
        <span id="cloud-infrastructure" className="scroll-mt-28" />
        <span id="app-development" className="scroll-mt-28" />
        <span id="device-management" className="scroll-mt-28" />
        <span id="data-analytics" className="scroll-mt-28" />
        <span id="defender" className="scroll-mt-28" />
        <span id="identity" className="scroll-mt-28" />
        <span id="endpoint" className="scroll-mt-28" />
        <span id="vault" className="scroll-mt-28" />
        <span id="threat-intel" className="scroll-mt-28" />
      </div>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("honesty.title")} description={t("honesty.body")} />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/nova">{t("cta.nova")}</ButtonLink>
              <ButtonLink href="/ai" variant="secondary">
                {t("cta.intelligence")}
              </ButtonLink>
              <ButtonLink href="/developers" variant="secondary">
                {t("cta.developers")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
