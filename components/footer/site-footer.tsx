import { getLocale, getTranslations } from "next-intl/server";
import { AetherLogo } from "@/components/brand/aether-logo";
import { LocaleSwitcher } from "@/components/locale/locale-switcher";
import { CookiePreferencesTrigger } from "@/components/privacy/cookie-preferences";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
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
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-[var(--border)]">
      <Container className="pt-[clamp(3.25rem,5.5vw,4.75rem)] pb-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] lg:gap-20">
          <div className="max-w-[17.5rem]">
            <AetherLogo showWordmark />
            <p className="mt-5 text-[length:var(--text-small)] leading-relaxed text-[var(--text-secondary)]">
              {tFooter("tagline")}
            </p>
            <p className="mt-3 text-[length:var(--text-caption)] leading-relaxed text-[var(--text-muted)]">
              {tFooter("supporting")}
            </p>
          </div>

          <nav
            aria-label={tFooter("navigationLabel")}
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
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

        <div className="mt-10 flex flex-col gap-5 border-t border-[var(--border)] pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                {tFooter("copyright", { year })}
              </p>
              <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
                {tFooter("languageNote", { language: localeNames[locale] })}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <LocaleSwitcher />
              <ThemeToggle />
              <CookiePreferencesTrigger />
            </div>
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
          </ul>
        </div>
      </Container>
    </footer>
  );
}
