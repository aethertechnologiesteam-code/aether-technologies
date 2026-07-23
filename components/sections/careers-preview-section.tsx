import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";

export async function CareersPreviewSection() {
  const t = await getTranslations("home.careers");

  return (
    <section className="section section-warm" aria-labelledby="careers-preview-title">
      <Container variant="editorial">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="careers-preview-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-9">
          <EmptyState
            title={t("emptyTitle")}
            description={t("emptyBody")}
            action={<ButtonLink href="/careers">{t("cta")}</ButtonLink>}
          />
        </Reveal>
      </Container>
    </section>
  );
}
