import { getLocale, getTranslations } from "next-intl/server";
import { AetherLogo } from "@/components/brand/aether-logo";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { CookiePreferencesTrigger } from "@/components/privacy/cookie-preferences";
import { Container } from "@/components/ui/container";
import { StatusPill } from "@/components/ui/status-pill";
import { footerGroups, footerLegalLinks } from "@/data/navigation";
import { localeNames, type Locale } from "@/lib/i18n/config";
import { Link } from "@/lib/i18n/navigation";

function messageKey(dotted: string, prefix: string) {
  return dotted.startsWith(`${prefix}.`)
    ? dotted.slice(prefix.length + 1)
    : dotted;
}

function navLabelKey(dotted: string) {
  return dotted.startsWith("nav.") ? dotted.slice(4) : dotted;
}

export async function SiteFooter() {
  const locale = (await getLocale()) as Locale;
  const tFooter = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tNewsletter = await getTranslations("footer.newsletter");

  return (
    <footer className="site-footer relative overflow-hidden border-t border-[var(--border)]">
      <div aria-hidden="true" className="footer-atmosphere absolute inset-0 -z-10" />

      <Container className="relative pt-[clamp(3.25rem,5.5vw,4.75rem)] pb-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] lg:gap-20">
          <div className="max-w-[17.5rem]">
            <AetherLogo showWordmark />
            <p className="mt-5 text-[length:var(--text-small)] leading-relaxed text-[var(--text-secondary)]">
              {tFooter("tagline")}
            </p>
            <p className="mt-3 text-[length:var(--text-caption)] leading-relaxed text-[var(--text-muted)]">
              {tFooter("supporting")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <StatusPill>{tFooter("statusLabel")}</StatusPill>
            </div>
            <p className="mt-3 max-w-[16rem] text-[length:var(--text-caption)] leading-relaxed text-[var(--text-muted)]">
              {tFooter("productStatus")}
            </p>
          </div>

          <nav
            aria-label={tFooter("navigationLabel")}
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
          >
            {footerGroups.map((group) => (
              <div key={group.titleKey} className="min-w-0">
                <h2 className="footer-heading">
                  {tFooter(messageKey(group.titleKey, "footer"))}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="footer-link">
                        {link.labelKey.startsWith("footer.")
                          ? tFooter(messageKey(link.labelKey, "footer"))
                          : tNav(navLabelKey(link.labelKey))}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="newsletter-panel mt-14 grid gap-6 px-5 py-6 sm:px-7 sm:py-7 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em] text-[var(--text)]">
              {tNewsletter("title")}
            </h2>
            <p className="mt-2.5 max-w-sm text-[length:var(--text-small)] leading-relaxed text-[var(--text-secondary)]">
              {tNewsletter("body")}
            </p>
          </div>
          <NewsletterForm compact />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
              {tFooter("copyright")}
            </p>
            <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
              {tFooter("languageNote", { language: localeNames[locale] })}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLegalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="footer-legal-link">
                  {link.labelKey.startsWith("footer.")
                    ? tFooter(messageKey(link.labelKey, "footer"))
                    : tNav(navLabelKey(link.labelKey))}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferencesTrigger />
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
