"use client";

import { useRef, useState } from "react";
import { ImagePlus, Link2, Loader2 } from "lucide-react";

const field =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 text-sm text-white outline-none focus:border-[var(--accent)]";

type Props = {
  label?: string;
  value: string;
  onChange: (url: string) => void;
};

export function ImageUrlUpload({ label = "Image", value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        credentials: "include",
        body,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2 md:col-span-2">
      <p className="text-sm text-white/65">{label}</p>
      <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
        <div className="relative flex h-[88px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/30">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="text-white/30" size={28} />
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-xs text-white/45">
            <span className="mb-1 inline-flex items-center gap-1">
              <Link2 size={12} /> Image URL or path
            </span>
            <input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://… or /uploads/…"
              className={field}
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              className="hidden"
              onChange={(e) => void onFile(e.target.files?.[0])}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-white/85 hover:bg-white/5 disabled:opacity-60"
            >
              {uploading ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}
              {uploading ? "Uploading…" : "Upload image"}
            </button>
            {value && (
              <button
                type="button"
                className="text-xs text-white/45 hover:text-white/80"
                onClick={() => onChange("")}
              >
                Clear
              </button>
            )}
          </div>
          {error && <p className="text-xs text-[#ff7b7b]">{error}</p>}
        </div>
      </div>
    </div>
  );
}
