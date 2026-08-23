"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IotLogo } from "@/components/IotLogo";
import { useSiteContent } from "@/hooks/useSiteContent";

export function Footer() {
  const pathname = usePathname();
  const { content } = useSiteContent();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--section-deep)] pb-8 md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8 md:py-14">
        <div className="max-w-md">
          <Link href="/" aria-label={`${content.brand.name} home`}>
            <IotLogo />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
            {content.brand.footerBlurb}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]" aria-label="Footer">
          <Link href="/" className="transition hover:text-[var(--accent)]">
            Home
          </Link>
          <Link href="/landing" className="transition hover:text-[var(--accent)]">
            Landing page
          </Link>
          <Link href="/contact" className="transition hover:text-[var(--accent)]">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
