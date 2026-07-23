import type { ReactNode } from "react";
import { BrandIsolate } from "@/components/i18n/brand-isolate";

/** Rich-text tag handlers for Latin brand isolation. */
export const brandRichTags = {
  brand: (chunks: ReactNode) => <BrandIsolate>{chunks}</BrandIsolate>,
  name: (chunks: ReactNode) => <BrandIsolate>{chunks}</BrandIsolate>,
};
