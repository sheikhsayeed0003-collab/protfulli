import type { Metadata } from "next";
import Link from "next/link";
import { AdminControlCenter } from "@/components/admin/AdminPanels";

export const metadata: Metadata = {
  title: "Admin — IoT Programmers",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="nx-shell min-h-screen bg-[var(--bg)] text-white">
      <div className="mx-auto max-w-5xl space-y-8 px-5 py-10 md:px-8 md:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="nx-section-label">Hidden admin</p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
              Full site control
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/55">
              Not in public nav. Bookmark <code className="text-[var(--accent)]">/admin</code>. Edit
              brand, pages, GTM, and campaign URLs.
            </p>
          </div>
          <Link href="/" className="text-sm text-[var(--accent)] hover:underline">
            ← Back to site
          </Link>
        </div>
        <AdminControlCenter />
      </div>
    </div>
  );
}
