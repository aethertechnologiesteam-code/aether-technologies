import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DeveloperInterestForm } from "@/components/forms/developer-interest-form";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.developers" });
  return buildPageMetadata(locale, t("title"), t("description"), "/developers");
}

const componentKeys = [
  "sdk",
  "ui",
  "runtime",
  "tools",
  "connectors",
  "models",
] as const;

const sampleCode = `import { NovaClient } from "@nova/sdk";

const nova = new NovaClient({
  projectId: "demo-workspace",
});

// Request a plan — no ambient privileges
const plan = await nova.assistant.plan({
  intent: "Draft a cited summary of Q3 metrics",
  constraints: { localPreferred: true },
});

// Inspect sources before accepting work
for (const source of plan.sources) {
  console.log(source.uri, source.excerpt);
}

// Consequential tools require explicit approval
await nova.actions.preview("export.pdf", {
  artifactId: plan.draftId,
});`;

export default async function DevelopersPage({ params }: PageProps) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);
  const t = await getTranslations("developers");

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
            <StatusPill className="mt-6">{t("hero.status")}</StatusPill>
          </Reveal>
        </Container>
      </section>

      <section id="sdk" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container>
          <Reveal>
            <SectionHeading title={t("components.title")} />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {componentKeys.map((key) => (
              <article
                key={key}
                id={key === "tools" ? "tools" : undefined}
                className={`capability-item ${key === "tools" ? "scroll-mt-28" : ""}`}
              >
                <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold">
                  {t(`components.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {t(`components.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="documentation" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("documentation.title")} description={t("documentation.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="api-reference" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("apiReference.title")} description={t("apiReference.body")} />
            <span id="apis" className="sr-only scroll-mt-28" aria-hidden />
          </Reveal>
        </Container>
      </section>

      <section id="design" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("design.title")} description={t("design.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="code" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="tech">
          <Reveal>
            <SectionHeading title={t("code.title")} description={t("code.body")} />
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <pre
              id="samples"
              className="scroll-mt-28 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5 font-[family-name:var(--font-mono)] text-[length:var(--text-code)] leading-relaxed text-[var(--text-secondary)]"
            >
              <code>{sampleCode}</code>
            </pre>
            <p className="mt-3 form-hint">
              Illustrative SDK sample — APIs are proposed, not published.
            </p>
          </Reveal>
        </Container>
      </section>

      <section id="publishing" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("publishing.title")} description={t("publishing.body")} />
            <p className="mt-4 text-[var(--text-secondary)]">{t("distribution.body")}</p>
          </Reveal>
        </Container>
      </section>

      <section id="marketplace" className="section-tight scroll-mt-28 bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("marketplace.title")} description={t("marketplace.body")} />
          </Reveal>
        </Container>
      </section>

      <section id="community" className="section scroll-mt-28">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("community.title")} description={t("community.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("preview.title")} description={t("preview.body")} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container variant="editorial">
          <Reveal>
            <SectionHeading title={t("form.title")} />
            <div className="mt-8">
              <DeveloperInterestForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-tight bg-[var(--bg-soft)]">
        <Container variant="editorial">
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">{t("cta.primary")}</ButtonLink>
              <ButtonLink href="/roadmap" variant="secondary">
                {t("cta.secondary")}
              </ButtonLink>
            </div>
            <p className="mt-4 form-hint">{t("cta.docsNote")}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
