import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyPageShell } from "@/components/academy/academy-page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import {
  academyFaqs,
  faqCategoryIds,
  type AcademyFaq,
} from "@/data/academy";
import { JsonLd } from "@/lib/seo/structured-data";

type FaqPageProps = {
  locale: string;
};

function buildFaqSchema(
  faqs: readonly AcademyFaq[],
  translate: (key: string) => string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: translate(faq.questionKey),
      acceptedAnswer: {
        "@type": "Answer",
        text: translate(faq.answerKey),
      },
    })),
  };
}

export async function FaqPage({ locale }: FaqPageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("academy.faq");

  return (
    <>
      <JsonLd data={buildFaqSchema(academyFaqs, (key) => t(key))} />
      <AcademyPageShell
        locale={locale}
        path="/academy/faq"
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
        actions={<ButtonLink href="/contact">{t("contactCta")}</ButtonLink>}
      >
        <section className="section" aria-labelledby="faq-categories-title">
          <Container variant="editorial">
            <h2 id="faq-categories-title" className="sr-only">
              {t("categoriesTitle")}
            </h2>
            <div className="space-y-10">
              {faqCategoryIds.map((categoryId) => {
                const categoryFaqs = academyFaqs.filter(
                  (faq) => faq.categoryId === categoryId,
                );

                return (
                  <section
                    key={categoryId}
                    aria-labelledby={`faq-category-${categoryId}`}
                  >
                    <h3
                      id={`faq-category-${categoryId}`}
                      className="eyebrow mb-4"
                    >
                      {t(`categories.${categoryId}`)}
                    </h3>
                    <div className="border-t border-[var(--border-strong)]">
                      {categoryFaqs.map((faq) => (
                        <details
                          key={faq.id}
                          className="group border-b border-[var(--border-strong)]"
                        >
                          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]">
                            <span>{t(faq.questionKey)}</span>
                            <span
                              aria-hidden="true"
                              className="text-[length:var(--text-h3)] leading-none group-open:rotate-45"
                            >
                              +
                            </span>
                          </summary>
                          <p className="max-w-[48rem] pb-6 pe-10 text-[var(--text-secondary)]">
                            {t(faq.answerKey)}
                          </p>
                        </details>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </Container>
        </section>
      </AcademyPageShell>
    </>
  );
}
