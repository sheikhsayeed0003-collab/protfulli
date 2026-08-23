type SectionBlendProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** Current section base background */
  from: string;
  /** Next section background for soft blend */
  to: string;
  glow?: string;
};

/**
 * Seamless section wrapper — soft gradient blend + ambient glow, no hard borders.
 */
export function SectionBlend({
  children,
  id,
  className = "",
  from,
  to,
  glow = "rgba(66, 41, 194, 0.18)",
}: SectionBlendProps) {
  return (
    <section
      id={id}
      className={`nx-section relative overflow-hidden ${className}`}
      style={
        {
          "--section-from": from,
          "--section-to": to,
          "--section-glow": glow,
          background: from,
        } as React.CSSProperties
      }
    >
      <div className="nx-section-ambient" aria-hidden />
      <div className="relative z-[1]">{children}</div>
      <div className="nx-section-blend" aria-hidden />
    </section>
  );
}
