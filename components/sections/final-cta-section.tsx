import { getTranslations } from "next-intl/server";
import { HeroEnvironment } from "@/components/hero/hero-environment";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export async function FinalCtaSection() {
  const t = await getTranslations("home.finalCta");

  return (
    <section
      className="final-cta-section relative overflow-hidden border-t border-[var(--border)]"
      aria-labelledby="final-cta-title"
    >
      <HeroEnvironment intensity="soft" className="opacity-90" />

      <Container
        variant="editorial"
        className="relative py-[clamp(4rem,8vw,6.5rem)] text-center"
      >
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={t("eyebrow")}
            title={<span id="final-cta-title">{t("title")}</span>}
            description={t("body")}
            className="mx-auto"
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/about" className="min-h-11 px-5">
              {t("primaryCta")}
            </ButtonLink>
            <ButtonLink href="/nova" variant="secondary" className="min-h-11 px-5">
              {t("secondaryCta")}
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" className="min-h-11 px-5">
              {t("tertiaryCta")}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
