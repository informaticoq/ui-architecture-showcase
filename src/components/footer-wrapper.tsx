"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./footer";

export function FooterWrapper() {
  const pathname = usePathname();

  // Hide footer on specific pages (like login, dashboard, or fullscreen editors)
  const hideFooterRoutes = ["/login", "/dashboard"];
  
  const shouldHideFooter = hideFooterRoutes.some(route => 
    pathname?.startsWith(route)
  );

  if (shouldHideFooter) {
    return null;
  }

  return <Footer />;
}