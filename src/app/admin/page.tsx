import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin — IoT Programmers",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <AdminShell>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="nx-section-label">Admin dashboard</p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
            Full site control
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/55">
            Logged-in only. Content saves to MongoDB when connected.
          </p>
        </div>
        <Link href="/" className="text-sm text-[var(--accent)] hover:underline">
          ← Back to site
        </Link>
      </div>
    </AdminShell>
  );
}
