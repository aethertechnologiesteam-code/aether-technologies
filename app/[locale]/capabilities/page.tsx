import { redirect } from "@/lib/i18n/navigation";

type PageProps = { params: Promise<{ locale: string }> };

export default async function CapabilitiesPage({ params }: PageProps) {
  const { locale } = await params;
  redirect({ href: "/what-we-do", locale });
}
