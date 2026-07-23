import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactCategories, isContactCategory } from "@/data/contact";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ inquiry?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return buildPageMetadata(locale, t("title"), t("description"), "/contact");
}

export default async function ContactPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const { inquiry } = await searchParams;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("pages.contact");
  const initialCategory =
    inquiry && isContactCategory(inquiry) ? inquiry : "general";

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
      />

      <section className="section section-band">
        <Container variant="wide">
          <SectionHeading
            title={t("categories.title")}
            description={t("categories.intro")}
          />
          <div className="mt-10 grid border-y border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-4">
            {contactCategories.map((category, index) => (
              <article
                key={category.id}
                className="min-h-40 border-b border-[var(--border-subtle)] py-6 sm:px-5 sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0"
              >
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-3 font-semibold">{t(category.labelKey)}</h2>
                <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                  {t(category.descriptionKey)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <ContactForm initialCategory={initialCategory} />
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
            <SectionHeading title={t("channels.title")} />
            <ul className="mt-8 grid gap-3 text-[var(--text-secondary)] sm:grid-cols-2">
              <li>
                <ButtonLink href="/insights" variant="ghost" className="px-0">
                  {t("channels.newsroom")}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink href="/careers" variant="ghost" className="px-0">
                  {t("channels.careers")}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink href="/cybersecurity" variant="ghost" className="px-0">
                  {t("channels.security")}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink href="/privacy" variant="ghost" className="px-0">
                  {t("channels.privacy")}
                </ButtonLink>
              </li>
            </ul>
            <p className="mt-6 text-[length:var(--text-caption)] text-[var(--text-muted)]">
              {t("channels.noSocial")}
            </p>
        </Container>
      </section>
    </>
  );
}
