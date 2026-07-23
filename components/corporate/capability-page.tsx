import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EditorialMediaSlot } from "@/components/ui/editorial-media-slot";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  capabilityById,
  type CapabilityId,
} from "@/data/corporate";
import {
  capabilityMedia,
  type CapabilityMediaId,
} from "@/lib/assets/registry";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

export async function buildCapabilityMetadata(
  locale: string,
  id: CapabilityId,
): Promise<Metadata> {
  const capability = capabilityById[id];
  const t = await getTranslations({
    locale,
    namespace: `meta.capabilityDetails.${id}`,
  });
  return buildPageMetadata(locale, t("title"), t("description"), capability.href);
}

type CapabilityPageProps = {
  locale: string;
  id: CapabilityId;
};

function hasCapabilityMedia(id: CapabilityId): id is CapabilityMediaId {
  return id in capabilityMedia;
}

export async function CapabilityPage({ locale, id }: CapabilityPageProps) {
  const capability = capabilityById[id];
  const t = await getTranslations(`pages.capabilityDetails.${id}`);
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");
  const media = hasCapabilityMedia(id) ? capabilityMedia[id] : null;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: tNav("whatWeDo"), path: "/what-we-do" },
          { name: t("title"), path: capability.href },
        ])}
      />
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("intro")}
        actions={
          <>
            <ButtonLink href="/contact">{t("contactCta")}</ButtonLink>
            <ButtonLink href="/what-we-do" variant="secondary">
              {tCommon("viewAll")}
            </ButtonLink>
          </>
        }
      />

      {media?.placement === "band" ? (
        <section className="border-b border-[var(--border-subtle)] bg-[var(--background-mist)]">
          <Container className="py-10 lg:py-12">
            <EditorialMediaSlot
              aspectRatio={media.aspectRatio}
              src={media.src}
              objectPosition={media.objectPosition}
              quality={media.quality}
              sizes={media.sizes}
              alt={t("media.alt")}
              caption="none"
            />
          </Container>
        </section>
      ) : null}

      <section className="section" aria-labelledby={`${id}-problems`}>
        <Container>
          <div
            className={
              media?.placement === "flip"
                ? "grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20"
                : "grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20"
            }
          >
            {media?.placement === "flip" ? (
              <>
                <ol className="order-2 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:order-1">
                  {capability.problemKeys.map((key, index) => (
                    <li key={key} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                      <span
                        aria-hidden="true"
                        className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-[length:var(--text-h4)] font-semibold">
                          {t(`problems.items.${key}.title`)}
                        </h3>
                        <p className="mt-2 text-[var(--text-secondary)]">
                          {t(`problems.items.${key}.body`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="order-1 lg:order-2">
                  <SectionHeading
                    eyebrow={t("problems.eyebrow")}
                    title={<span id={`${id}-problems`}>{t("problems.title")}</span>}
                    description={t("problems.body")}
                  />
                  <EditorialMediaSlot
                    className="mt-10"
                    aspectRatio={media.aspectRatio}
                    src={media.src}
                    objectPosition={media.objectPosition}
                    quality={media.quality}
                    sizes={media.sizes}
                    alt={t("media.alt")}
                    caption="none"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <SectionHeading
                    eyebrow={t("problems.eyebrow")}
                    title={<span id={`${id}-problems`}>{t("problems.title")}</span>}
                    description={t("problems.body")}
                  />
                  {media?.placement === "aside" ? (
                    <EditorialMediaSlot
                      className="mt-10"
                      aspectRatio={media.aspectRatio}
                      src={media.src}
                      objectPosition={media.objectPosition}
                      quality={media.quality}
                      sizes={media.sizes}
                      alt={t("media.alt")}
                      caption="none"
                    />
                  ) : null}
                </div>
                <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {capability.problemKeys.map((key, index) => (
                    <li key={key} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                      <span
                        aria-hidden="true"
                        className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-[length:var(--text-h4)] font-semibold">
                          {t(`problems.items.${key}.title`)}
                        </h3>
                        <p className="mt-2 text-[var(--text-secondary)]">
                          {t(`problems.items.${key}.body`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </Container>
      </section>

      <section className="section section-band" aria-labelledby={`${id}-services`}>
        <Container>
          <SectionHeading
            eyebrow={t("services.eyebrow")}
            title={<span id={`${id}-services`}>{t("services.title")}</span>}
            description={t("services.body")}
          />
          <ul className="mt-12 grid border-y border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-3">
            {capability.serviceKeys.map((key, index) => (
              <li
                key={key}
                className="grid min-h-28 grid-cols-[2rem_1fr] gap-3 border-b border-[var(--border-subtle)] py-6 sm:px-5 sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0"
              >
                <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold">
                  {t(`services.items.${key}`)}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section" aria-labelledby={`${id}-principles`}>
        <Container>
          <SectionHeading
            eyebrow={t("principles.eyebrow")}
            title={<span id={`${id}-principles`}>{t("principles.title")}</span>}
            description={t("principles.body")}
          />
          <div className="mt-12 grid border-y border-[var(--border-strong)] md:grid-cols-2 lg:grid-cols-4">
            {capability.principleKeys.map((key, index) => (
              <article
                key={key}
                className="border-b border-[var(--border-subtle)] py-7 md:px-6 md:odd:border-e lg:border-e lg:first:ps-0 lg:last:border-e-0 lg:last:pe-0"
              >
                <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[length:var(--text-h4)] font-semibold">
                  {t(`principles.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`principles.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[var(--inverse-background)] text-[var(--inverse-text)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-center">
            <div>
              <p className="eyebrow text-[color-mix(in_srgb,var(--inverse-text)_65%,transparent)]">
                {t("method.eyebrow")}
              </p>
              <h2 className="mt-4 text-[length:var(--text-h1)] font-semibold">
                {t("method.title")}
              </h2>
            </div>
            <ol className="grid gap-px bg-[color-mix(in_srgb,var(--inverse-text)_18%,transparent)] sm:grid-cols-2 lg:grid-cols-4">
              {capability.focusKeys.map((key, index) => (
                <li key={key} className="bg-[var(--inverse-background)] p-5">
                  <span className="text-[length:var(--text-caption)] opacity-65">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block font-semibold">
                    {t(`method.steps.${key}`)}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial" className="text-center">
          <h2 className="text-[length:var(--text-h1)] font-semibold">
            {t("finalCta.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-[40rem] text-[var(--text-secondary)]">
            {t("finalCta.body")}
          </p>
          <ButtonLink href="/contact" className="mt-8">
            {t("contactCta")}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
