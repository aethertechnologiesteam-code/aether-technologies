import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const cloudCapabilityKeys = [
  "storage",
  "synchronization",
  "compute",
  "aiInfrastructure",
  "backup",
  "enterpriseServices",
] as const;

const securityCapabilityKeys = [
  "identityProtection",
  "deviceSecurity",
  "secureBoot",
  "dataPrivacy",
  "applicationIntegrity",
  "enterpriseManagement",
] as const;

export async function CloudSecuritySection() {
  const t = await getTranslations("home.cloudSecurity");

  return (
    <section className="section bg-[var(--bg-soft)]" aria-labelledby="cloud-security-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="cloud-security-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.04}>
            <article className="border-t border-[var(--border)] pt-8">
              <p className="eyebrow">{t("cloud.eyebrow")}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.025em] text-[var(--text)]">
                {t("cloud.title")}
              </h3>
              <p className="mt-4 text-[length:var(--text-body-lg)] secondary">
                {t("cloud.body")}
              </p>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                {cloudCapabilityKeys.map((key) => (
                  <li
                    key={key}
                    className="bg-[var(--bg-elevated)] px-4 py-3 text-[length:var(--text-body)] text-[var(--text-secondary)]"
                  >
                    {t(`cloud.capabilities.${key}`)}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink href="/products#cloud" variant="secondary">
                  {t("cloud.cta")}
                </ButtonLink>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="border-t border-[var(--border)] pt-8">
              <p className="eyebrow">{t("security.eyebrow")}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-semibold tracking-[-0.025em] text-[var(--text)]">
                {t("security.title")}
              </h3>
              <p className="mt-4 text-[length:var(--text-body-lg)] secondary">
                {t("security.body")}
              </p>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                {securityCapabilityKeys.map((key) => (
                  <li
                    key={key}
                    className="bg-[var(--bg-elevated)] px-4 py-3 text-[length:var(--text-body)] text-[var(--text-secondary)]"
                  >
                    {t(`security.capabilities.${key}`)}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink href="/security" variant="secondary">
                  {t("security.cta")}
                </ButtonLink>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
