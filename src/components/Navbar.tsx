"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IotLogo } from "@/components/IotLogo";

const links = [
  { href: "/", label: "Home" },
  { href: "/landing", label: "Landing page" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_90%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="IoT Programmers home" className="min-w-0">
          <IotLogo />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative pb-1 text-sm font-medium transition ${
                  active ? "text-white" : "text-[var(--muted)] hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] nx-grad-bar rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
