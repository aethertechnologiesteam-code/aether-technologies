import type { Metadata } from "next";
import { locales } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/utilities/cn";

function normalizePath(pathname = "") {
  if (!pathname || pathname === "/") return "";
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function buildPageMetadata(
  locale: string,
  title: string,
  description: string,
  pathname = "",
): Metadata {
  const path = normalizePath(pathname);
  const url = absoluteUrl(`/${locale}${path}`);

  const languages = {
    ...Object.fromEntries(
      locales.map((l) => [l, absoluteUrl(`/${l}${path}`)]),
    ),
    "x-default": absoluteUrl(`/en${path}`),
  };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      locale,
      url,
      type: "website",
      siteName: "Aether Technologies",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
