"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export function GtmProvider({ children }: { children: React.ReactNode }) {
  const injected = useRef(false);

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;

    async function boot() {
      try {
        const res = await fetch("/api/settings/gtm");
        const data = (await res.json()) as { gtmId?: string };
        const gtmId = data.gtmId?.trim();
        if (!gtmId) return;

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          "gtm.start": new Date().getTime(),
          event: "gtm.js",
        });

        const script = document.createElement("script");
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
        document.head.appendChild(script);

        const noscript = document.createElement("noscript");
        noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(
          gtmId,
        )}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
        document.body.prepend(noscript);
      } catch {
        /* ignore */
      }
    }

    void boot();
  }, []);

  return children;
}
