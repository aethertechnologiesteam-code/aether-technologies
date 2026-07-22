import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";

const conceptKeys = ["sdk", "api", "tools", "connectors", "models"] as const;

const sampleCode = `// Proposed surface — not published
import { AetherClient } from "@aether/sdk";

const client = new AetherClient({ project: "preview" });

const plan = await client.intelligence.plan({
  intent: "Summarize project context",
  constraints: { localPreferred: true },
});

await client.actions.preview("export.pdf", {
  artifactId: plan.draftId,
});`;

export async function DevelopersSection() {
  const t = await getTranslations("home.developers");

  return (
    <section className="section" aria-labelledby="developers-home-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={t("eyebrow")}
                title={<span id="developers-home-title">{t("title")}</span>}
                description={t("body")}
              />
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href="/developers">{t("ctaPrimary")}</ButtonLink>
                <ButtonLink href="/developers#documentation" variant="secondary">
                  {t("ctaSecondary")}
                </ButtonLink>
                <StatusPill>{t("status")}</StatusPill>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="mt-10">
              <ul className="flex flex-wrap gap-2">
                {conceptKeys.map((key) => (
                  <li
                    key={key}
                    className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-1.5 text-[length:var(--text-caption)] font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]"
                  >
                    {t(`concepts.${key}`)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <p className="max-w-[36rem] border-s-2 border-[var(--border)] ps-4 text-[length:var(--text-body)] secondary">
                {t("note")}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <pre className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5 font-[family-name:var(--font-mono)] text-[length:var(--text-code)] leading-relaxed text-[var(--text-secondary)]">
              <code>{sampleCode}</code>
            </pre>
            <p className="mt-3 form-hint">{t("codeNote")}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
