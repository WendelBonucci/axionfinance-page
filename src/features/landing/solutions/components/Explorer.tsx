"use client";

import { domAnimation, LazyMotion, MotionConfig, m, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { groups } from "../solutions";
import { Example } from "./Example";

const chipClass =
  "flex min-h-12 items-center justify-center gap-1.5 rounded-full border px-2 text-xs font-medium transition-colors sm:gap-2.5 sm:px-5 sm:text-sm motion-reduce:transition-none cursor-pointer";
const selectedClass = "border-success/80 bg-success/15 text-foreground shadow-[0_0_22px_-8px] shadow-primary/50";
const idleClass = "border-white/5 bg-white/[0.075] text-foreground hover:border-primary/60 hover:bg-white/10";

export function Explorer() {
  const [group, setGroup] = useState(0);
  const [choice, setChoice] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const items = groups[group].items;

  function select(index: number) {
    if (group !== index) {
      setGroup(index);
      setChoice(0);
    }
  }

  function navigate(event: React.KeyboardEvent, index: number) {
    const last = groups.length - 1;
    const keys: Record<string, number> = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current?.querySelectorAll("button")[next]?.focus();
    select(next);
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div ref={tabs} role="tablist" aria-label="Objetivos" className="relative mx-auto mt-7 grid max-w-sm grid-cols-3 border-b border-white/30">
          {groups.map(({ title }, index) => (
            <button
              key={title}
              id={`tab-${index}`}
              role="tab"
              type="button"
              aria-selected={group === index}
              tabIndex={group === index ? 0 : -1}
              aria-controls="solution-panel"
              onClick={() => select(index)}
              onKeyDown={(event) => navigate(event, index)}
              className="min-h-12 cursor-pointer text-xs sm:text-sm font-semibold text-foreground/75 hover:text-foreground aria-selected:text-success"
            >
              {title}
            </button>
          ))}
          <m.span
            aria-hidden
            className="absolute -bottom-0.5 h-1 w-1/3 rounded-full bg-success shadow-[0_0_16px] shadow-success/45"
            animate={{ x: `${group * 100}%` }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
          />
        </div>
        <div role="tabpanel" id="solution-panel" aria-labelledby={`tab-${group}`}>
          <div key={group} className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
            {items.map(({ title, Icon }, index) => (
              <m.button
                key={title}
                type="button"
                aria-pressed={choice === index}
                onClick={() => setChoice(index)}
                initial={reduced ? false : { y: 10 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.24, delay: reduced ? 0 : index * 0.035 }}
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.96 }}
                className={`${chipClass} ${choice === index ? selectedClass : idleClass}`}
              >
                <Icon size={18} aria-hidden className="shrink-0 text-success" />
                {title}
              </m.button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <Example key={items[choice].title} item={items[choice]} />
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
