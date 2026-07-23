import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { mediaRegistry } from "@/lib/assets/registry";
import { brandRichTags } from "@/lib/i18n/brand";

export async function AetherHero() {
  const t = await getTranslations("home.hero");
  const media = mediaRegistry.homepageHero;

  return (
    <section
      aria-labelledby="aether-hero-title"
      className="hero-stage relative isolate overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <Container className="relative">
        <div className="hero-composition">
          <div className="hero-composition__copy">
            <p className="eyebrow text-[var(--accent)]">{t("eyebrow")}</p>

            <h1
              id="aether-hero-title"
              className="display-xl mt-5 max-w-[18ch]"
            >
              {t("title")}
            </h1>

            <p className="mt-6 max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.7] text-[var(--text-secondary)]">
              {t.rich("subtitle", brandRichTags)}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/what-we-do" variant="primary">
                {t.rich("primaryCta", brandRichTags)}
              </ButtonLink>
              <ButtonLink href="/company" variant="secondary">
                {t("secondaryCta")}
              </ButtonLink>
            </div>
          </div>

          <div className="hero-composition__visual">
            <figure className="editorial-media editorial-media--photo relative m-0 h-full w-full">
              <div
                className="editorial-media__frame relative overflow-hidden"
                style={{ aspectRatio: media.aspectRatio }}
              >
                <Image
                  src={media.src}
                  alt={t("media.alt")}
                  width={media.width}
                  height={media.height}
                  priority
                  fetchPriority="high"
                  quality={media.quality}
                  sizes={media.sizes}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: media.objectPosition }}
                />
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
