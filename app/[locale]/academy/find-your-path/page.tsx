import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FindYourPath } from "@/components/academy/find-your-path";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

const pathname = "/academy/find-your-path";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "meta.academy.findYourPath",
  });
  return buildPageMetadata(locale, t("title"), t("description"), pathname);
}

export default async function FindYourPathPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("academy.findYourPath");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: t("breadcrumbs.home"), path: "" },
          { name: t("breadcrumbs.academy"), path: "/academy" },
          { name: t("breadcrumbs.current"), path: pathname },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
      />
      <section className="section" aria-labelledby="path-tool-title">
        <Container variant="editorial">
          <h2 id="path-tool-title" className="sr-only">
            {t("toolTitle")}
          </h2>
          <FindYourPath />
        </Container>
      </section>
    </>
  );
}
