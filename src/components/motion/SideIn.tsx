"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SideInProps = {
  children: React.ReactNode;
  from?: "left" | "right";
  className?: string;
  delay?: number;
};

export function SideIn({
  children,
  from = "left",
  className = "",
  delay = 0,
}: SideInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const xFrom = from === "left" ? "-100vw" : "100vw";
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: xFrom, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.05,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play reverse play reverse",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [from, delay]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
