import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";
import { Link } from "@/lib/i18n/navigation";

const audienceItems = [
  { key: "enterprise", href: "/enterprise" },
  { key: "education", href: "/education" },
  { key: "government", href: "/products#government" },
  { key: "smallBusiness", href: "/products#small-business" },
  { key: "researchInstitutions", href: "/research" },
  { key: "developerOrganizations", href: "/developers" },
] as const;

const capabilityItems = [
  { key: "deviceManagement", href: "/products#device-management" },
  { key: "identityAndAccess", href: "/enterprise" },
  { key: "secureCollaboration", href: "/products#modern-work" },
  { key: "aiTransformation", href: "/products#ai-transformation" },
  { key: "applicationDeployment", href: "/products#app-development" },
  { key: "cloudConnectivity", href: "/products#cloud-infrastructure" },
  { key: "administrativeControl", href: "/enterprise" },
] as const;

export async function EnterpriseSection() {
  const t = await getTranslations("home.enterprise");

  return (
    <section className="section bg-[var(--bg-soft)]" aria-labelledby="enterprise-home-title">
      <Container variant="editorial">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="enterprise-home-title">{t("title")}</span>}
            description={t("body")}
          />
          <StatusPill className="mt-6">{t("status")}</StatusPill>
        </Reveal>

        <Reveal delay={0.04} className="mt-10">
          <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
            {t("audiencesTitle")}
          </h3>
          <ul className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {audienceItems.map(({ key, href }, index) => (
              <Reveal key={key} delay={index * 0.03}>
                <li>
                  <Link
                    href={href}
                    className="group block py-5 transition-colors hover:bg-[var(--bg-elevated)]"
                  >
                    <p className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                      {t(`audiences.${key}.title`)}
                    </p>
                    <p className="mt-2 secondary">{t(`audiences.${key}.body`)}</p>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
            {t("capabilitiesTitle")}
          </h3>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
            {capabilityItems.map(({ key, href }) => (
              <li key={key} className="bg-[var(--bg-elevated)]">
                <Link href={href} className="group block px-4 py-4 transition-colors hover:bg-[var(--bg-soft)]">
                  <p className="font-[family-name:var(--font-display)] text-[length:var(--text-body)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {t(`capabilities.${key}.title`)}
                  </p>
                  <p className="mt-1 text-[length:var(--text-small)] secondary">
                    {t(`capabilities.${key}.body`)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="mt-8">
          <p className="max-w-[36rem] text-[length:var(--text-body)] muted">
            {t("disclaimer")}
          </p>
          <div className="mt-6">
            <ButtonLink href="/enterprise" variant="secondary">
              {t("cta")}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
