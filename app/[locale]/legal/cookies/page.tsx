import { redirect } from "next/navigation";

type PageProps = { params: Promise<{ locale: string }> };

/** Canonical cookie policy lives at /[locale]/cookie-policy */
export default async function LegacyCookiesRedirect({ params }: PageProps) {
  const { locale } = await params;
  redirect(`/${locale}/cookie-policy`);
}
