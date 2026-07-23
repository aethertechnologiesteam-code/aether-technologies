import { redirect } from "@/lib/i18n/navigation";

type PageProps = { params: Promise<{ locale: string }> };

/** Canonical cookie policy lives at /[locale]/cookies */
export default async function LegacyCookiesRedirect({ params }: PageProps) {
  const { locale } = await params;
  redirect({ href: "/cookies", locale });
}
