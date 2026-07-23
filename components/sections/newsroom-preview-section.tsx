import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";

export async function NewsroomPreviewSection() {
  const t = await getTranslations("home.newsroom");

  return (
    <section id="insights" className="section" aria-labelledby="newsroom-preview-title">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="newsroom-preview-title">{t("title")}</span>}
            description={t("body")}
          />
        </Reveal>

        <Reveal delay={0.04} className="mt-9">
          <EmptyState
            title={t("emptyTitle")}
            description={t("emptyBody")}
            action={
              <ButtonLink href="/insights" variant="secondary">
                {t("cta")}
              </ButtonLink>
            }
          />
        </Reveal>
      </Container>
    </section>
  );
}
