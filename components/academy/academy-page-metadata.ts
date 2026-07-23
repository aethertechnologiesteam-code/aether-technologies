import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function buildAcademyPageMetadata(
  locale: string,
  pageId: string,
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace: `meta.academy.${pageId}`,
  });

  return buildPageMetadata(locale, t("title"), t("description"), path);
}
