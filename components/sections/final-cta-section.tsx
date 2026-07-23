import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandRichTags } from "@/lib/i18n/brand";

export async function FinalCtaSection() {
  const t = await getTranslations("home.finalCta");

  return (
    <section
      className="final-cta-section border-t border-[var(--border)]"
      aria-labelledby="final-cta-title"
    >
      <Container
        variant="editorial"
        className="py-[clamp(4rem,8vw,6.5rem)] text-center"
      >
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={t("eyebrow")}
            title={<span id="final-cta-title">{t("title")}</span>}
            description={t.rich("body", brandRichTags)}
            className="mx-auto"
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">
              {t.rich("primaryCta", brandRichTags)}
            </ButtonLink>
            <ButtonLink
              href="/company"
              variant="secondary"
            >
              {t("secondaryCta")}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
