import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { CookiePreferencesTrigger } from "@/components/privacy/cookie-preferences";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.privacy" });
  return buildPageMetadata(locale, t("title"), t("description"), "/privacy");
}

const sectionKeys = [
  "collect",
  "use",
  "nova",
  "retention",
  "rights",
  "contact",
] as const;

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("legal.privacy");
  const tCookies = await getTranslations("legal.cookies");

  return (
    <section className="section">
      <Container variant="editorial">
        <Reveal>
          <StatusPill>{t("status")}</StatusPill>
          <h1 className="display-l mt-4">{t("title")}</h1>
          <p className="mt-2 form-hint">{t("updated")}</p>
          <p className="mt-6 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("intro")}
          </p>
          <div className="mt-12 space-y-10">
            {sectionKeys.map((key) => (
              <article key={key}>
                <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                  {t(`sections.${key}.title`)}
                </h2>
                <p className="mt-3 text-[var(--text-secondary)]">
                  {t(`sections.${key}.body`)}
                </p>
              </article>
            ))}

            <article id="cookies">
              <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                {tCookies("title")}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">{tCookies("intro")}</p>
              <div className="mt-6 space-y-6">
                {(["essential", "analytics", "thirdParty", "manage"] as const).map(
                  (key) => (
                    <div key={key}>
                      <h3 className="font-semibold text-[var(--text)]">
                        {tCookies(`sections.${key}.title`)}
                      </h3>
                      <p className="mt-2 text-[var(--text-secondary)]">
                        {tCookies(`sections.${key}.body`)}
                      </p>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-6">
                <CookiePreferencesTrigger variant="button" label="manage" />
              </div>
            </article>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
