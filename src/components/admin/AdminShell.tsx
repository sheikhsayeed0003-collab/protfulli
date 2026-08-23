"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { AdminControlCenter } from "@/components/admin/AdminPanels";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="nx-shell min-h-screen bg-[var(--bg)] text-white">
      <div className="border-b border-white/10 bg-[#0a1218]/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <p className="text-sm font-medium text-white/80">IoT Programmers Admin</p>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/5"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>
      <div className="mx-auto max-w-5xl space-y-8 px-5 py-10 md:px-8 md:py-14">
        {children}
        <AdminControlCenter />
      </div>
    </div>
  );
}
