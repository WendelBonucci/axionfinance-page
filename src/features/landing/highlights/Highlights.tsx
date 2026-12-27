"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { slides } from "./slides";

const arrowClass = "grid size-11 cursor-pointer place-items-center rounded-full border border-primary/40 hover:bg-primary hover:text-primary-foreground motion-safe:transition-colors";
const panelClass = "relative isolate overflow-hidden rounded-3xl border border-primary/25 bg-linear-to-br from-primary/15 via-card to-background";

export function Highlights() {
  const [viewport, api] = useEmblaCarousel({ loop: true, breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!api) return;
    const sync = () => setActive(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);

  const Icon = slides[active].Icon;

  return (
    <section aria-label="Destaques do Axion" aria-roledescription="carrossel" className={panelClass}>
      <div aria-hidden className="pointer-events-none absolute top-1/2 right-[16%] -z-10 hidden -translate-y-1/2 translate-x-1/2 md:block">
        {[220, 320, 420, 520, 620].map((size) => (
          <span key={size} style={{ width: size, height: size }} className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-primary/15" />
        ))}
        <div className="grid size-36 place-items-center rounded-full bg-primary/10 text-success shadow-[0_0_90px] shadow-primary/25">
          <Icon key={active} size={76} strokeWidth={1.3} className="motion-safe:animate-in motion-safe:zoom-in-75 motion-safe:duration-500" />
        </div>
      </div>
      <div ref={viewport} className="cursor-grab overflow-hidden active:cursor-grabbing">
        <div className="flex touch-pan-y touch-pinch-zoom">
          {slides.map(({ title, message, text, Icon }, index) => (
            <div key={title} aria-hidden={index !== active} className="min-w-0 flex-[0_0_100%] px-5 pt-7 select-none sm:px-10 sm:pt-10 md:pr-[34%] lg:pl-14">
              <p className="flex items-center gap-2 text-sm font-semibold text-success">
                <Icon aria-hidden size={20} className="md:hidden" />
                {title}
              </p>
              <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">{message}</h2>
              <p className="mt-4 max-w-lg text-pretty leading-7 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 px-5 py-6 sm:px-10 sm:pb-10 lg:px-14">
        <button type="button" aria-label="Destaque anterior" onClick={() => api?.scrollPrev()} className={arrowClass}>
          <ArrowLeft aria-hidden size={18} />
        </button>
        <button type="button" aria-label="Próximo destaque" onClick={() => api?.scrollNext()} className={arrowClass}>
          <ArrowRight aria-hidden size={18} />
        </button>
        <span aria-live="polite" className="sr-only">
          {active + 1} de {slides.length}. {slides[active].title}. {slides[active].message}
        </span>
        <div className="ml-auto flex sm:ml-5">
          {slides.map(({ title }, index) => (
            <button key={title} type="button" aria-label={title} aria-pressed={index === active} onClick={() => api?.scrollTo(index)} className="group grid h-11 w-6 cursor-pointer place-items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground group-aria-pressed:w-5 group-aria-pressed:bg-success motion-safe:transition-all" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
