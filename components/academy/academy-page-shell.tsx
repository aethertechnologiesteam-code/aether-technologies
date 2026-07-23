import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Link } from "@/lib/i18n/navigation";
import { breadcrumbSchema, JsonLd } from "@/lib/seo/structured-data";

type AcademyPageShellProps = {
  locale: string;
  path: string;
  eyebrow: ReactNode;
  title: string;
  description: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
};

export async function AcademyPageShell({
  locale,
  path,
  eyebrow,
  title,
  description,
  actions,
  children,
}: AcademyPageShellProps) {
  const tCommon = await getTranslations("common");
  const tChrome = await getTranslations("academy.chrome");
  const tShared = await getTranslations("academy.shared");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: tCommon("home"), path: "" },
          { name: tChrome("name"), path: "/academy" },
          { name: title, path },
        ])}
      />
      <div className="border-b border-[var(--border-subtle)] py-4">
        <Container>
          <nav aria-label={tShared("breadcrumbLabel")}>
            <ol className="flex flex-wrap items-center gap-2 text-[length:var(--text-small)] text-[var(--text-secondary)]">
              <li>
                <Link className="underline-offset-4 hover:underline" href="/">
                  {tCommon("home")}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  className="underline-offset-4 hover:underline"
                  href="/academy"
                >
                  {tChrome("name")}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[var(--text-primary)]">
                {title}
              </li>
            </ol>
          </nav>
        </Container>
      </div>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={actions}
      />
      {children}
    </>
  );
}
