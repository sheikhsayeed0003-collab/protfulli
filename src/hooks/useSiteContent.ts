"use client";

import { useEffect, useState } from "react";
import { DEFAULT_SITE_CONTENT, type SiteContent } from "@/lib/site-content-defaults";

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    void fetch("/api/settings/content")
      .then((r) => r.json())
      .then((data: SiteContent) => {
        if (alive && data?.home) setContent(data);
      })
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  return { content, ready };
}
