import { m, useReducedMotion } from "motion/react";
import type { Solution } from "../solutions";

export function Example({ item }: { item: Solution }) {
  const reduced = useReducedMotion();
  const { Icon, title, text, example, rows, metric } = item;
  return (
    <m.div
      initial={reduced ? false : { y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mt-6 sm:mt-9 grid max-w-4xl items-center gap-6 rounded-3xl border border-white/10 bg-background/50 p-5 text-left shadow-2xl shadow-black/10 sm:p-8 md:grid-cols-2 md:gap-10"
    >
      <div className="flex flex-col items-center gap-3 text-center sm:gap-5 md:flex-row md:text-left">
        <div className="relative grid size-16 sm:size-24 shrink-0 place-items-center rounded-full bg-primary/10 text-success">
          {metric && (
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 -rotate-90 fill-none stroke-current stroke-[4]">
              <circle cx="50" cy="50" r="47" opacity="0.16" />
              <m.circle
                cx="50"
                cy="50"
                r="47"
                strokeLinecap="round"
                initial={{ pathLength: reduced ? metric.percent / 100 : 0 }}
                whileInView={{ pathLength: metric.percent / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: "easeOut" }}
              />
            </svg>
          )}
          <Icon aria-hidden size={34} className="max-sm:size-5" strokeWidth={1.6} />
        </div>
        <div>
          <h3 className="text-base font-semibold sm:text-xl">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-foreground/75">{text}</p>
          {metric && (
            <p className="mt-3 text-sm font-medium text-success">
              {metric.percent}% {metric.label}
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
        <p className="mb-3 text-sm font-semibold">
          <span className="text-muted-foreground">Exemplo · </span>
          {example}
        </p>
        <dl className="space-y-2 text-sm tabular-nums">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-2 text-foreground/75 last:border-t last:border-white/10 last:pt-2 last:font-semibold last:text-success">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </m.div>
  );
}
