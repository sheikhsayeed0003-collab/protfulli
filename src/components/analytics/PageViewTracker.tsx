"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { initUtmCapture, trackPageView } from "@/utils/gtm";

export function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    initUtmCapture();
    trackPageView();
  }, [pathname, searchParams]);

  return null;
}
