import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EditorialMediaSlot } from "@/components/ui/editorial-media-slot";
import { SectionHeading } from "@/components/ui/section-heading";
import { mediaRegistry } from "@/lib/assets/registry";

const areaKeys = [
  "responsibleAi",
  "secureSystems",
  "humanComputerInteraction",
  "distributedComputing",
  "automation",
  "digitalPlatforms",
] as const;

export async function InnovationPreviewSection() {
  const t = await getTranslations("home.innovation");
  const tCommon = await getTranslations("common");

  return (
    <section
      id="research"
      className="section perspective-section"
      aria-labelledby="innovation-preview-title"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.85fr)] lg:items-end lg:gap-16">
          <Reveal>
            <SectionHeading
              tone="inverse"
              eyebrow={t("eyebrow")}
              title={<span id="innovation-preview-title">{t("title")}</span>}
              description={t("body")}
              className="max-w-[40rem]"
            />
          </Reveal>
          <EditorialMediaSlot
            tone="research"
            aspectRatio={mediaRegistry.research.aspectRatio}
            src={mediaRegistry.research.src}
            quality={mediaRegistry.research.quality}
            objectPosition={mediaRegistry.research.objectPosition}
            sizes={mediaRegistry.research.sizes}
            className="border-[color-mix(in_srgb,var(--inverse-text)_18%,transparent)]"
            alt={t("media.alt")}
            caption="none"
          />
        </div>

        <ul className="mt-14 grid border-y border-[color-mix(in_srgb,var(--inverse-text)_18%,transparent)] sm:grid-cols-2 lg:grid-cols-3">
          {areaKeys.map((key, index) => (
            <li
              key={key}
              className="grid min-h-28 grid-cols-[2rem_1fr] gap-3 border-b border-[color-mix(in_srgb,var(--inverse-text)_14%,transparent)] py-6 sm:px-5 sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0"
            >
              <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-caption)] opacity-60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold text-[var(--inverse-text)]">
                {t(`areas.${key}`)}
              </span>
            </li>
          ))}
        </ul>

        <Reveal delay={0.08} className="mt-8">
          <ButtonLink href="/research" variant="secondary">
            {tCommon("learnMore")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
