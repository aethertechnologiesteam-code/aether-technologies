import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const focusKeys = [
  "enterpriseSoftware",
  "appliedAi",
  "intelligentAutomation",
  "securePlatforms",
  "cloudModernization",
  "dataInfrastructure",
  "developerExperience",
  "appliedResearch",
] as const;

export async function FocusAreasSection() {
  const t = await getTranslations("home.focus");

  return (
    <section
      id="focus"
      className="section section-mist"
      aria-labelledby="focus-title"
    >
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={<span id="focus-title">{t("title")}</span>}
          description={t("body")}
        />
        <ul className="mt-12 grid border-y border-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-4">
          {focusKeys.map((key, index) => (
            <li
              key={key}
              className="min-h-28 border-b border-[var(--border-subtle)] py-6 sm:px-5 sm:odd:border-e lg:border-e lg:px-6 lg:[&:nth-child(4n)]:border-e-0"
            >
              <span className="block font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-3 block font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold">
                {t(`items.${key}`)}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
