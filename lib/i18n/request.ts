import { getRequestConfig } from "next-intl/server";
import { isLocale, defaultLocale, type Locale } from "./config";

async function loadMessages(locale: Locale) {
  try {
    return (await import(`../../messages/${locale}.json`)).default;
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error(
        `[i18n] Failed to load messages for locale="${locale}". Falling back to "${defaultLocale}".`,
        error,
      );
    }
    return (await import(`../../messages/${defaultLocale}.json`)).default;
  }
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale: Locale =
    requested && isLocale(requested) ? requested : defaultLocale;

  return {
    locale,
    messages: await loadMessages(locale),
    onError(error) {
      if (process.env.NODE_ENV === "development") {
        console.error(
          `[i18n] locale=${locale} code=${error.code} ${error.message}`,
        );
      }
    },
    getMessageFallback({ namespace, key, error }) {
      const path = [namespace, key].filter(Boolean).join(".");
      if (process.env.NODE_ENV === "development") {
        console.warn(
          `[i18n] MISSING KEY locale=${locale} path=${path} code=${error.code}`,
        );
        // Visible in UI during development so missing keys cannot hide silently.
        return `⟦${locale}:${path}⟧`;
      }
      // Production: never expose raw keys; prefer empty string over English silent swap.
      return "";
    },
  };
});
