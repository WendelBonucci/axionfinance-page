"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const lines = Array.from({ length: 16 }, (_, i) => `M-10 ${80 + i * 12} C${540 - i * 30} 285 -100 465 ${160 - i * 14} 760`);

export function Contours() {
  const backdrop = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = backdrop.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const wave = gsap.fromTo(
        element.querySelectorAll("[data-pulse]"),
        { strokeDashoffset: 0.18 },
        {
          strokeDashoffset: -1,
          autoRound: false,
          duration: 1.9,
          stagger: 0.14,
          ease: "power2.inOut",
          paused: true,
        },
      );
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) wave.restart();
        },
        { threshold: 0.2 },
      );
      observer.observe(element);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);
  return (
    <div ref={backdrop} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {["top-0", "bottom-0 rotate-180"].map((position) => (
        <svg aria-hidden="true" key={position} viewBox="0 0 200 44" className={`absolute left-1/2 w-32 -translate-x-1/2 fill-background sm:w-48 ${position}`}>
          <path d="M0 0H200C141 0 146 42 100 42S59 0 0 0Z" />
        </svg>
      ))}
      {["left-0", "right-0 rotate-180"].map((side) => (
        <svg aria-hidden="true" key={side} viewBox="0 0 360 720" preserveAspectRatio="none" className={`absolute inset-y-0 h-full w-[28%] fill-none stroke-success ${side}`}>
          {lines.map((d) => (
            <path key={d} d={d} strokeWidth=".8" className="opacity-10 sm:opacity-20" />
          ))}
          {[1, 5, 9].map((index) => (
            <path key={index} data-pulse="" d={lines[index]} pathLength="1" strokeDasharray=".14 1.1" strokeDashoffset=".18" strokeLinecap="round" strokeWidth="1.6" />
          ))}
        </svg>
      ))}
    </div>
  );
}
