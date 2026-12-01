"use client";

import { useEffect } from "react";
import { CookieConsentBanner } from "@/components/common/CookieConsentBanner";
import { FloatingContactDock } from "@/components/common/FloatingContactDock";
import { fetchApiJson } from "@/lib/api";

export function ClientShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Sync MongoDB company info into localStorage for client-side getters
    fetchApiJson<unknown>("/api/company").then((data) => {
      if (data) {
        localStorage.setItem("sun_company_info", JSON.stringify(data));
      }
    });
  }, []);

  return (
    <>
      {children}
      <FloatingContactDock />
      <CookieConsentBanner />
    </>
  );
}
