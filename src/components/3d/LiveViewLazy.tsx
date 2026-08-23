"use client";

import dynamic from "next/dynamic";

export const LiveViewCanvasLazy = dynamic(
  () => import("@/components/3d/LiveViewCanvas").then((m) => m.LiveViewCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-[420px] place-items-center rounded-3xl border border-white/10 bg-[#061525] text-sm text-white/60 md:h-[520px]">
        Loading 3D Live View…
      </div>
    ),
  },
);
