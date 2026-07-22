import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SignUpForm } from "@/components/forms/sign-up-form";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.signUp" });
  return buildPageMetadata(locale, t("title"), t("description"), "/sign-up");
}

export default async function SignUpPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("auth.signUp");

  return (
    <section className="section">
      <Container variant="editorial">
        <Reveal>
          <h1 className="display-l">{t("title")}</h1>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
            {t("subtitle")}
          </p>
          <div className="mt-10">
            <SignUpForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
