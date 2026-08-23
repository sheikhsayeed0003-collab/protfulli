"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { LiveViewCanvasLazy } from "@/components/3d/LiveViewLazy";
import { SectionBlend } from "@/components/motion/SectionBlend";
import { SideIn } from "@/components/motion/SideIn";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function LandingPage() {
  const { content } = useSiteContent();
  const l = content.landing;

  return (
    <>
      <SectionBlend
        from="var(--section-navy)"
        to="var(--section-surface)"
        glow="rgba(30,200,176,0.3)"
        className="pt-[72px]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <SideIn from="left">
            <p className="nx-section-label">{l.label}</p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              {l.headlineBefore}{" "}
              <span className="nx-grad-text">{l.headlineAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">{l.subhead}</p>
            <Link href="/#live-3d" className="nx-btn-primary mt-8 inline-flex">
              {l.cta} <ArrowRight size={16} />
            </Link>
          </SideIn>
          <SideIn from="right">
            <LiveViewCanvasLazy />
          </SideIn>
        </div>
      </SectionBlend>

      <SectionBlend
        from="var(--section-surface)"
        to="var(--section-light)"
        glow="rgba(255,176,32,0.12)"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {l.pillars.map((item, i) => (
              <SideIn key={item.title} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.04}>
                <article className="h-full rounded-2xl border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md">
                  <div className="mb-4 h-1 w-14 nx-grad-bar rounded-full" />
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
                </article>
              </SideIn>
            ))}
          </div>
        </div>
      </SectionBlend>

      <SectionBlend from="var(--section-navy)" to="var(--section-soft)" glow="rgba(30,200,176,0.12)">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <SideIn from="left">
            <p className="nx-section-label">Featured Projects</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
              Work from iotprogrammers.com
            </h2>
          </SideIn>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
            {content.projects.map((p, i) => (
              <SideIn key={p.title} from={i % 2 === 0 ? "left" : "right"} delay={(i % 3) * 0.04}>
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
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent-2)]">
                      {p.category}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold leading-snug sm:text-base">{p.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-[11px] text-[var(--muted)] sm:text-xs">{p.desc}</p>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-0.5 text-xs text-[var(--accent)] hover:underline"
                      >
                        Demo <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                </article>
              </SideIn>
            ))}
          </div>
        </div>
      </SectionBlend>

      <SectionBlend
        from="var(--section-light)"
        to="var(--section-navy)"
        glow="rgba(30,200,176,0.1)"
        className="text-[var(--ink-on-light)]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <SideIn from="left">
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-[var(--accent)]">
              {l.partnersLabel}
            </p>
            <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-semibold md:text-5xl">
              {l.partnersTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-[#4d635c]">{l.partnersBody}</p>
          </SideIn>
          <SideIn from="right" className="mt-8">
            <Link href="/contact" className="nx-btn-primary">
              {l.partnersCta} <ArrowRight size={16} />
            </Link>
          </SideIn>
        </div>
      </SectionBlend>
    </>
  );
}
