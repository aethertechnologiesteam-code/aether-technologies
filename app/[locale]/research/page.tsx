import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EditorialMediaSlot } from "@/components/ui/editorial-media-slot";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  researchAreaIds,
  researchEmptyStateIds,
} from "@/data/corporate";
import { mediaRegistry } from "@/lib/assets/registry";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

const workflowIds = ["question", "investigate", "prototype", "evaluate", "apply"] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.research" });
  return buildPageMetadata(locale, t("title"), t("description"), "/research");
}

export default async function ResearchPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.research");
  const tCommon = await getTranslations("common");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: t("title"), path: "/research" },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
        actions={<ButtonLink href="/contact">{t("contactCta")}</ButtonLink>}
      />

      <section className="section perspective-section" aria-labelledby="research-areas-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <div>
              <SectionHeading
                tone="inverse"
                eyebrow={t("areas.eyebrow")}
                title={<span id="research-areas-title">{t("areas.title")}</span>}
                description={t("areas.body")}
              />
              <EditorialMediaSlot
                className="mt-10 border-[color-mix(in_srgb,var(--inverse-text)_18%,transparent)]"
                tone="research"
                aspectRatio={mediaRegistry.research.aspectRatio}
                src={mediaRegistry.research.src}
                quality={mediaRegistry.research.quality}
                objectPosition={mediaRegistry.research.objectPosition}
                sizes={mediaRegistry.research.sizes}
                alt={t("media.alt")}
                caption="none"
              />
            </div>
            <ul className="grid border-y border-[color-mix(in_srgb,var(--inverse-text)_18%,transparent)] sm:grid-cols-2">
              {researchAreaIds.map((id, index) => (
                <li
                  key={id}
                  className="grid min-h-28 grid-cols-[2rem_1fr] gap-3 border-b border-[color-mix(in_srgb,var(--inverse-text)_14%,transparent)] py-6 sm:px-5 sm:odd:border-e"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold text-[var(--inverse-text)]">{t(`areas.items.${id}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby="research-workflow-title">
        <Container>
          <SectionHeading
            eyebrow={t("workflow.eyebrow")}
            title={<span id="research-workflow-title">{t("workflow.title")}</span>}
            description={t("workflow.body")}
          />
          <ol className="mt-12 grid gap-px bg-[var(--border-strong)] md:grid-cols-5">
            {workflowIds.map((id, index) => (
              <li key={id} className="bg-[var(--background-secondary)] p-6">
                <span className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-semibold">{t(`workflow.steps.${id}.title`)}</h3>
                <p className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                  {t(`workflow.steps.${id}.body`)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section" aria-labelledby="research-output-title">
        <Container>
          <SectionHeading
            eyebrow={t("outputs.eyebrow")}
            title={<span id="research-output-title">{t("outputs.title")}</span>}
            description={t("outputs.body")}
          />
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {researchEmptyStateIds.map((id) => (
              <EmptyState
                key={id}
                title={t(`outputs.items.${id}.title`)}
                description={t(`outputs.items.${id}.body`)}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
