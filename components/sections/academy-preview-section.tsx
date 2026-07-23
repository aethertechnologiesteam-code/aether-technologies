import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const modelKeys = [
  "learning",
  "laboratories",
  "projects",
  "mentorship",
  "internshipReadiness",
  "careerReadiness",
] as const;

export async function AcademyPreviewSection() {
  const t = await getTranslations("home.academy");

  return (
    <section
      id="academy"
      className="section academy-preview border-y border-[var(--border-subtle)]"
      aria-labelledby="academy-title"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <p className="eyebrow">{t("division")}</p>
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={<span id="academy-title">{t("title")}</span>}
              description={t("body")}
            />
            <p className="mt-5 max-w-[40rem] text-[length:var(--text-small)] text-[var(--text-muted)]">
              {t("availability")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/academy">
                {t("primaryCta")}
              </ButtonLink>
                <ButtonLink href="/academy/find-your-path" variant="secondary">
                {t("secondaryCta")}
              </ButtonLink>
            </div>
          </div>

          <ul className="grid border-y border-[var(--border-strong)] sm:grid-cols-2">
            {modelKeys.map((key) => (
              <li
                key={key}
                className="border-b border-[var(--border-subtle)] py-5 sm:px-5 sm:odd:border-e"
              >
                <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold">
                  {t(`items.${key}`)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
