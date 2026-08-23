"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AppWindow, Home, Mail, Menu, X } from "lucide-react";
import { track3DInteraction } from "@/utils/gtm";

const slot =
  "flex h-full w-0 min-w-0 flex-1 flex-col items-center justify-start gap-0.5 pt-0.5";

export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <nav
        className="fixed bottom-0 left-0 right-0 z-[1001] flex h-[58px] items-start overflow-visible rounded-t-xl bg-[#030d43] px-1 pt-2 md:hidden"
        style={{ paddingBottom: "max(0.35rem, env(safe-area-inset-bottom))" }}
        aria-label="Mobile"
      >
        <Link
          href="/landing"
          aria-label="Landing page"
          className={`${slot} ${
            pathname === "/landing" ? "text-[var(--accent)]" : "text-white"
          }`}
        >
          <AppWindow size={20} strokeWidth={2.25} />
          <span className="max-w-full px-0.5 text-center text-[7px] font-bold uppercase leading-tight tracking-wide">
            Landing page
          </span>
        </Link>

        <Link
          href="/"
          className={`${slot} ${
            pathname === "/" ? "text-[var(--accent)]" : "text-white"
          }`}
        >
          <Home size={20} strokeWidth={2.25} />
          <span className="max-w-full truncate text-[8px] font-bold uppercase tracking-wide">
            Home
          </span>
        </Link>

        <div className="relative z-10 flex w-0 min-w-0 flex-1 items-start justify-center">
          <button
            type="button"
            aria-label="Open 3D live view"
            className="relative flex -translate-y-3 flex-col items-center justify-center"
            onClick={() => {
              track3DInteraction("nav-cube", "home_tap", { from: pathname });
              router.push("/#live-3d");
            }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -top-8 left-1/2 h-14 w-28 -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(180,230,255,0.55)_0%,rgba(120,200,255,0.2)_45%,transparent_70%)] blur-[2px]"
            />
            <div className="relative flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full bg-[#030d43] ring-2 ring-[#030d43]">
              <svg
                width="46"
                height="46"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute h-[46px] w-[46px]"
                aria-hidden
              >
                <defs>
                  <linearGradient id="navCubeNeon" x1="18" y1="14" x2="86" y2="88">
                    <stop stopColor="#7dd3fc" />
                    <stop offset="0.45" stopColor="#38bdf8" />
                    <stop offset="0.75" stopColor="#a3e635" />
                    <stop offset="1" stopColor="#facc15" />
                  </linearGradient>
                  <filter id="navCubeGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.6" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <rect x="18" y="18" width="64" height="64" rx="14" fill="#000" />
                <rect
                  x="18"
                  y="18"
                  width="64"
                  height="64"
                  rx="14"
                  stroke="url(#navCubeNeon)"
                  strokeWidth="3.2"
                  filter="url(#navCubeGlow)"
                />
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/3d.gif"
                alt=""
                width={46}
                height={46}
                className="relative z-[1] h-[46px] w-[46px] object-contain"
                draggable={false}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          </button>
        </div>

        <Link
          href="/contact"
          className={`${slot} ${
            pathname === "/contact" ? "text-[var(--accent)]" : "text-white"
          }`}
        >
          <Mail size={20} strokeWidth={2.25} />
          <span className="max-w-full truncate text-[8px] font-bold uppercase tracking-wide">
            Contact
          </span>
        </Link>

        <button
          type="button"
          className={`${slot} text-white`}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={20} strokeWidth={2.25} />
          <span className="max-w-full truncate text-[8px] font-bold uppercase tracking-wide">
            Menu
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[1002] md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Close menu overlay"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-[var(--nav-bar)] px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Menu</p>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close">
                <X className="text-white" size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <Link href="/" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-white hover:bg-white/5">
                Home
              </Link>
              <Link href="/landing" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-white hover:bg-white/5">
                Landing page
              </Link>
              <Link href="/contact" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-white hover:bg-white/5">
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
