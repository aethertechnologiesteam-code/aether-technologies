import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { CookiePreferencesTrigger } from "@/components/privacy/cookie-preferences";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";
import { getLegalDocument } from "@/data/legal";
import { brandRichTags } from "@/lib/i18n/brand";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.privacy" });
  return buildPageMetadata(locale, t("title"), t("description"), document.pathname);
}

const document = getLegalDocument("privacy");

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("pages.privacy");

  return (
    <section className="section">
      <Container variant="editorial">
        <Reveal>
          <StatusPill>{t("status")}</StatusPill>
          <h1 className="display-l mt-4">{t("title")}</h1>
          <p className="mt-6 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t.rich("intro", brandRichTags)}
          </p>
          <div className="mt-12 space-y-10">
            {document.sections.map((key) => (
              <article key={key}>
                <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                  {t(`sections.${key}.title`)}
                </h2>
                <p className="mt-3 text-[var(--text-secondary)]">
                  {t(`sections.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <CookiePreferencesTrigger variant="button" label="manage" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
