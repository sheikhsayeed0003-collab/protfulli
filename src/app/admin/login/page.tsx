"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogIn } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error — is MongoDB connected?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="nx-shell flex min-h-screen items-center justify-center bg-[var(--bg)] px-5 text-white">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl border border-white/10 bg-[#0e2135] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
      >
        <div>
          <p className="nx-section-label">Admin</p>
          <h1 className="mt-3 flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-semibold">
            <Lock size={22} className="text-[var(--accent)]" /> Sign in
          </h1>
          <p className="mt-2 text-sm text-white/55">
            Protected dashboard — MongoDB session required.
          </p>
        </div>

        <label className="block text-sm text-white/65">
          Email
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--accent)]"
          />
        </label>

        <label className="block text-sm text-white/65">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--accent)]"
          />
        </label>

        {error && <p className="text-sm text-[#ff7b7b]">{error}</p>}

        <button type="submit" disabled={loading} className="nx-btn-primary w-full disabled:opacity-60">
          <LogIn size={16} /> {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
