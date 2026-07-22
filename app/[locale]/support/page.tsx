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
  const t = await getTranslations({ locale, namespace: "meta.support" });
  return buildPageMetadata(locale, t("title"), t("description"), "/support");
}

const supportItems = [
  { id: "nova", group: "help", item: "nova" },
  { id: "account", group: "help", item: "account" },
  { id: "troubleshooting", group: "help", item: "troubleshooting" },
  { id: "downloads", group: "resources", item: "downloads" },
  { id: "installation", group: "resources", item: "installation" },
  { id: "requirements", group: "resources", item: "requirements" },
  { id: "status", group: "resources", item: "status" },
  { id: "security", group: "trust", item: "security" },
  { id: "community", group: "trust", item: "community" },
  { id: "contact", group: "trust", item: "contact" },
] as const;

const groupKeys = ["help", "resources", "trust"] as const;

export default async function SupportPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("support");

  const itemKeys = {
    help: ["aether", "nova", "account", "troubleshooting"],
    resources: ["downloads", "installation", "requirements", "status"],
    trust: ["security", "community", "contact"],
  } as const;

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
            <SectionHeading title={t("notice.title")} description={t("notice.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {groupKeys.map((group) => (
              <Reveal key={group}>
                <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`groups.${group}.title`)}
                </h2>
                <ul className="mt-4 space-y-3">
                  {itemKeys[group].map((item) => {
                    const anchor = supportItems.find(
                      (entry) => entry.group === group && entry.item === item,
                    );

                    return (
                      <li
                        key={item}
                        id={anchor?.id}
                        className="scroll-mt-28 border-s-2 border-[var(--border)] ps-4 text-[var(--text-secondary)]"
                      >
                        {t(`groups.${group}.items.${item}`)}
                        <span className="ms-2 text-[length:var(--text-caption)] text-[var(--text-muted)]">
                          · {t("groups.itemStatus")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">{t("cta.contact")}</ButtonLink>
              <ButtonLink href="/security" variant="secondary">
                {t("cta.security")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
