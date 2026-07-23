import { redirect } from "@/lib/i18n/navigation";

type PageProps = { params: Promise<{ locale: string }> };

export default async function ResponsibleAiRedirectPage({ params }: PageProps) {
  const { locale } = await params;
  redirect({ href: "/artificial-intelligence", locale });
}
