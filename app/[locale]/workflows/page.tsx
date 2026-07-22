import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { workflows } from "@/data/workflows";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.workflows" });
  return buildPageMetadata(locale, t("title"), t("description"), "/workflows");
}

export default async function WorkflowsPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("workflows");
  const tApps = await getTranslations("applications");

  return (
    <>
      <section className="section">
        <Container>
          <Reveal>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="display-l mt-4">{t("hero.title")}</h1>
            <p className="mt-4 max-w-[42rem] text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {t("hero.subtitle")}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("intro.title")} description={t("intro.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <ul className="space-y-0">
            {workflows.map((workflow) => (
              <li
                key={workflow.id}
                id={workflow.id}
                className="border-t border-[var(--border)] py-10"
              >
                <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.02em]">
                  {t(`catalog.${workflow.id}.title`)}
                </h2>
                <p className="mt-3 max-w-[42rem] text-[var(--text-secondary)]">
                  {t(`catalog.${workflow.id}.summary`)}
                </p>
                <dl className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <dt className="eyebrow">{t("labels.input")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`catalog.${workflow.id}.input`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t("labels.apps")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {workflow.apps
                        .map((appId) => tApps(`catalog.${appId}.name`))
                        .join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t("labels.permissions")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`catalog.${workflow.id}.permissions`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t("labels.confirmations")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`catalog.${workflow.id}.confirmations`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t("labels.outputs")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`catalog.${workflow.id}.outputs`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t("labels.sources")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`catalog.${workflow.id}.sources`)}
                    </dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="eyebrow">{t("labels.result")}</dt>
                    <dd className="mt-2 text-[var(--text-secondary)]">
                      {t(`catalog.${workflow.id}.result`)}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-tight">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/applications">{t("cta.applications")}</ButtonLink>
            <ButtonLink href="/security" variant="secondary">
              {t("cta.security")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
