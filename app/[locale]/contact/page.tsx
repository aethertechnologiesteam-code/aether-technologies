import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return buildPageMetadata(locale, t("title"), t("description"), "/contact");
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("contact");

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
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("form.title")} />
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("channels.title")} />
            <ul className="mt-6 space-y-3 text-[var(--text-secondary)]">
              <li>
                <ButtonLink href="/newsroom" variant="secondary">
                  {t("channels.press")}
                </ButtonLink>
              </li>
              <li>{t("channels.updates")}</li>
              <li className="form-hint">{t("channels.noSocial")}</li>
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
