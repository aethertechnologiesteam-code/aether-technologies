import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getLegalDocument } from "@/data/legal";
import { brandRichTags } from "@/lib/i18n/brand";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.accessibility" });
  return buildPageMetadata(locale, t("title"), t("description"), document.pathname);
}

const document = getLegalDocument("accessibility");

export default async function AccessibilityPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("pages.accessibility");
  const tCommon = await getTranslations("common");

  return (
    <>
      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <h1 className="display-l">{t("title")}</h1>
            <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {t.rich("intro", brandRichTags)}
            </p>
          </Reveal>
        </Container>
      </section>

      {document.sections.map((key, index) => (
        <section
          key={key}
          className={`section-tight scroll-mt-28 ${index % 2 === 0 ? "bg-[var(--bg-soft)]" : ""}`}
        >
          <Container variant="editorial">
            <Reveal>
              <SectionHeading
                title={t(`sections.${key}.title`)}
                description={t(`sections.${key}.body`)}
              />
            </Reveal>
          </Container>
        </section>
      ))}

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/company#principles">{tCommon("learnMore")}</ButtonLink>
              <ButtonLink href="/company" variant="secondary">
                {tCommon("learnMore")}
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                {tCommon("contactUs")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
