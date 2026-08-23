"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionBlend } from "@/components/motion/SectionBlend";
import { SideIn } from "@/components/motion/SideIn";
import { useSiteContent } from "@/hooks/useSiteContent";
import { trackContact, trackLead } from "@/utils/gtm";

export default function ContactPage() {
  const { content } = useSiteContent();
  const c = content.contact;
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    trackLead({
      type: "contact_form",
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
    });
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <SectionBlend
      from="var(--section-navy)"
      to="var(--section-deep)"
      glow="rgba(30,200,176,0.22)"
      className="pt-[72px]"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-28">
        <SideIn from="left">
          <p className="nx-section-label">{c.label}</p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
            {c.headlineBefore} <span className="nx-grad-text">{c.headlineAccent}</span>
          </h1>
          <p className="mt-5 max-w-lg text-[var(--muted)]">{c.subhead}</p>

          <div className="mt-8 space-y-4 text-sm">
            <a
              href={`mailto:${c.email}`}
              className="flex items-center gap-3 text-white hover:text-[var(--accent)]"
              onClick={() => trackContact("email")}
            >
              <Mail size={18} className="text-[var(--accent)]" /> {c.email}
            </a>
            <p className="flex items-center gap-3 text-[var(--muted)]">
              <MapPin size={18} className="text-[var(--accent)]" /> {c.location}
            </p>
            <a
              href={`tel:${c.phone}`}
              className="flex items-center gap-3 text-white hover:text-[var(--accent)]"
              onClick={() => trackContact("phone")}
            >
              <Phone size={18} className="text-[var(--accent)]" /> {c.phone}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={c.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="nx-btn-ghost"
              onClick={() => trackContact("whatsapp")}
            >
              WhatsApp
            </a>
            {c.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="nx-btn-ghost"
              >
                {s.label}
              </a>
            ))}
          </div>
        </SideIn>

        <SideIn from="right">
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-8"
          >
            <label className="block text-sm text-[var(--muted)]">
              Name
              <input
                name="name"
                required
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              />
            </label>
            <label className="mt-4 block text-sm text-[var(--muted)]">
              Email
              <input
                name="email"
                type="email"
                required
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              />
            </label>
            <label className="mt-4 block text-sm text-[var(--muted)]">
              Phone
              <input
                name="phone"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              />
            </label>
            <label className="mt-4 block text-sm text-[var(--muted)]">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--bg)] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              />
            </label>
            <button type="submit" className="nx-btn-primary mt-6 w-full sm:w-auto">
              {sent ? (
                <>
                  Sent <CheckCircle2 size={16} />
                </>
              ) : (
                <>
                  Send message <Send size={16} />
                </>
              )}
            </button>
            {sent && (
              <p className="mt-3 text-sm text-[#66fc90]">Thanks — we&apos;ll get back to you soon.</p>
            )}
          </form>
        </SideIn>
      </div>
    </SectionBlend>
  );
}
