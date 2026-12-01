import type { ReactNode } from "react";
import SiteHeader from "@/app/components/SiteHeader";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <div className="crt" aria-hidden="true" />
    </>
  );
}
