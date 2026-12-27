"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BellRing, CalendarDays, ChartPie, CreditCard, ListChecks, Pause, Play, Sparkles, Wallet } from "lucide-react";
import { useRef, useState } from "react";

const topics = [
  { Icon: Wallet, label: "Contas" },
  { Icon: CreditCard, label: "Cartões" },
  { Icon: ChartPie, label: "Relatórios" },
  { Icon: CalendarDays, label: "Vencimentos" },
  { Icon: Sparkles, label: "Steve IA" },
  { Icon: ListChecks, label: "Tarefas" },
  { Icon: BellRing, label: "Lembretes" },
];

export function ResourceRibbon() {
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Tween | null>(null);

  useGSAP(() => {
    const element = track.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.to(element, { xPercent: -50, duration: 38, repeat: -1, ease: "none", paused: true });
      animation.current = tween;
      const observer = new IntersectionObserver(([entry]) => tween.paused(!entry.isIntersecting || element.dataset.paused === "true"));
      observer.observe(element);
      return () => {
        observer.disconnect();
        animation.current = null;
      };
    });
    return () => media.revert();
  }, []);

  function toggle() {
    animation.current?.paused(!paused);
    setPaused(!paused);
  }

  return (
    <div className="relative mb-12 flex items-center gap-3 border-y border-border py-3 sm:mb-20">
      <div aria-hidden className="min-w-0 flex-1 overflow-hidden mask-x-from-80%">
        <div ref={track} data-paused={paused} className="flex w-max min-w-[200%]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex flex-1 items-center justify-around gap-12 pr-12">
              {topics.map(({ label, Icon }) => (
                <span key={label} className="flex items-center gap-2 whitespace-nowrap font-semibold tracking-tight text-muted-foreground sm:text-xl">
                  <Icon size={22} aria-hidden className="text-success" strokeWidth={1.6} />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Reproduzir faixa" : "Pausar faixa"}
        onClick={toggle}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-border hover:text-success motion-reduce:hidden"
      >
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </div>
  );
}
