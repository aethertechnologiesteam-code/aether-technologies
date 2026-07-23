import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";
import { getLegalDocument } from "@/data/legal";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

const document = getLegalDocument("academyApplicantPrivacy");

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "meta.academyApplicantPrivacy",
  });
  return buildPageMetadata(
    locale,
    t("title"),
    t("description"),
    document.pathname,
  );
}

export default async function AcademyApplicantPrivacyPage({
  params,
}: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("pages.academyApplicantPrivacy");

  return (
    <section className="section">
      <Container variant="editorial">
        <Reveal>
          <StatusPill>{t("status")}</StatusPill>
          <h1 className="display-l mt-4">{t("title")}</h1>
          <p className="mt-6 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("intro")}
          </p>

          <dl className="mt-8 grid border-y border-[var(--border-strong)] sm:grid-cols-2">
            <div className="py-6 sm:pe-6">
              <dt className="font-semibold">{t("details.effectiveDateLabel")}</dt>
              <dd className="mt-1 text-[var(--text-secondary)]">
                {t("details.effectiveDate")}
              </dd>
            </div>
            <div className="border-t border-[var(--border-subtle)] py-6 sm:border-s sm:border-t-0 sm:ps-6">
              <dt className="font-semibold">{t("details.controllerLabel")}</dt>
              <dd className="mt-1 text-[var(--text-secondary)]">
                {t("details.controller")}
              </dd>
            </div>
          </dl>

          <div className="mt-12 space-y-10">
            {document.sections.map((key) => (
              <article key={key} id={key} className="scroll-mt-28">
                <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                  {t(`sections.${key}.title`)}
                </h2>
                <p className="mt-3 whitespace-pre-line text-[var(--text-secondary)]">
                  {t(`sections.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
