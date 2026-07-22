import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Link } from "@/lib/i18n/navigation";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="section">
      <Container className="text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-l mt-4">{t("title")}</h1>
        <p className="mx-auto mt-4 max-w-md text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
          {t("body")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">{t("cta")}</ButtonLink>
          <Link
            href="/contact"
            className="btn btn-secondary"
          >
            {t("secondary")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
