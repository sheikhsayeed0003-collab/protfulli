"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import { LiveViewCanvasLazy } from "@/components/3d/LiveViewLazy";
import { SectionBlend } from "@/components/motion/SectionBlend";
import { SideIn } from "@/components/motion/SideIn";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function HomePage() {
  const { content } = useSiteContent();
  const h = content.home;
  const about = content.about;
  const projects = content.projects.slice(0, 6);

  return (
    <>
      <SectionBlend
        from="var(--section-navy)"
        to="var(--section-soft)"
        glow="rgba(30,200,176,0.28)"
        className="min-h-[100svh] pt-[72px]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <SideIn from="left">
            <p className="nx-eyebrow">{h.eyebrow}</p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              {h.headlineBefore}{" "}
              <span className="nx-grad-text">{h.headlineAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              {h.subhead}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/landing" className="nx-btn-primary">
                {h.primaryCta} <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="nx-btn-ghost">
                {h.secondaryCta}
              </Link>
            </div>
            <p className="mt-12 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              <ArrowDown size={14} className="animate-bounce" /> Scroll
            </p>
          </SideIn>

          <SideIn from="right" delay={0.08}>
            <div id="live-3d">
              <LiveViewCanvasLazy />
            </div>
          </SideIn>
        </div>
      </SectionBlend>

      <SectionBlend
        from="var(--section-light)"
        to="var(--section-navy)"
        glow="rgba(255,176,32,0.12)"
        className="text-[var(--ink-on-light)]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 md:grid-cols-4 md:px-8">
          {h.stats.map((stat, i) => (
            <SideIn key={stat.label} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.04}>
              <p className="font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#5c716a]">
                {stat.label}
              </p>
            </SideIn>
          ))}
        </div>
      </SectionBlend>

      <SectionBlend
        from="var(--section-navy)"
        to="var(--section-soft)"
        glow="rgba(30,200,176,0.14)"
      >
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <SideIn from="left">
              <p className="nx-section-label">{about.title}</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
                {about.heading}
              </h2>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-[var(--muted)] md:text-base">
                  {p}
                </p>
              ))}
              <div className="mt-6 flex flex-wrap gap-2">
                {about.tags.slice(0, 10).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] bg-white/[0.04] px-3 py-1 text-xs text-[var(--accent)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SideIn>
            <SideIn from="right">
              <div className="rounded-2xl border border-[var(--line)] bg-white/[0.03] p-6 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">Technical Skills</p>
                <div className="mt-5 space-y-4">
                  {about.skills.map((s) => (
                    <div key={s.name}>
                      <div className="mb-1.5 flex justify-between text-xs text-[var(--muted)]">
                        <span>{s.name}</span>
                        <span>{s.percent}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full nx-grad-bar"
                          style={{ width: `${s.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SideIn>
          </div>
        </div>
      </SectionBlend>

      <SectionBlend
        from="var(--section-soft)"
        to="var(--section-surface)"
        glow="rgba(255,176,32,0.1)"
      >
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <SideIn from="left">
            <p className="nx-section-label">Services</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
              What we deliver
            </h2>
          </SideIn>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {h.differences.map((item, i) => (
              <SideIn key={item.title} from={i === 2 ? "right" : "left"} delay={i * 0.05}>
                <article className="h-full rounded-2xl border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md">
                  <div className="mb-5 h-1 w-16 nx-grad-bar rounded-full" />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
                </article>
              </SideIn>
            ))}
          </div>
        </div>
      </SectionBlend>

      <SectionBlend
        from="var(--section-surface)"
        to="var(--section-deep)"
        glow="rgba(30,200,176,0.12)"
      >
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SideIn from="left">
              <p className="nx-section-label">Featured Projects</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
                Recent work
              </h2>
            </SideIn>
            <SideIn from="right">
              <Link href="/landing" className="text-sm text-[var(--accent)] hover:underline">
                All capabilities →
              </Link>
            </SideIn>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
            {projects.map((p, i) => (
              <SideIn key={p.title} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.04}>
                <article className="overflow-hidden rounded-xl border border-[var(--line)] bg-white/[0.03]">
                  <div className="relative h-28 bg-[var(--bg)] sm:h-32 lg:h-36">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-3 sm:p-3.5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--accent-2)]">
                      {p.category}
                    </p>
                    <h3 className="mt-0.5 font-[family-name:var(--font-display)] text-sm font-semibold leading-snug sm:text-base">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[var(--muted)] sm:text-xs">
                      {p.desc}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-white/5 px-1.5 py-0.5 text-[9px] text-[var(--accent)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2.5 flex gap-2.5 text-xs font-medium text-[var(--accent)]">
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:underline">
                          Demo <ExternalLink size={10} />
                        </a>
                      )}
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SideIn>
            ))}
          </div>
        </div>
      </SectionBlend>

      <SectionBlend from="var(--section-deep)" to="var(--section-navy)" glow="rgba(255,176,32,0.08)">
        <div className="mx-auto max-w-7xl overflow-hidden px-5 py-16 md:px-8">
          <p className="nx-section-label text-center">Skills & Technologies</p>
          <div className="mt-8 flex animate-[scrollX_40s_linear_infinite] gap-3 whitespace-nowrap">
            {[...content.skillsList, ...content.skillsList].map((s, i) => (
              <span
                key={`${s}-${i}`}
                className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-[var(--muted)]"
              >
                #{s}
              </span>
            ))}
          </div>
        </div>
      </SectionBlend>

      <SectionBlend from="var(--section-deep)" to="var(--section-deep)" glow="rgba(30,200,176,0.2)">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="absolute inset-0 nx-grad-bar opacity-95" />
          <SideIn from="left" className="relative">
            <h2 className="max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink-on-light)] md:text-4xl">
              {h.ctaTitle}
            </h2>
            <p className="mt-3 max-w-xl text-[#1a2e28]">{h.ctaBody}</p>
          </SideIn>
          <SideIn from="right" className="relative">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink-on-light)] px-6 py-3 text-sm font-semibold text-white"
            >
              {h.ctaButton} <ArrowRight size={16} />
            </Link>
          </SideIn>
        </div>
      </SectionBlend>
    </>
  );
}
