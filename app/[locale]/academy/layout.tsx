import type { ReactNode } from "react";
import { AcademyContextHeader } from "@/components/academy/academy-context-header";
import { AcademyFooterContext } from "@/components/academy/academy-footer-context";

export default function AcademyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AcademyContextHeader />
      {children}
      <AcademyFooterContext />
    </>
  );
}
