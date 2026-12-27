"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { Chart } from "./Chart";

const months = [
  {
    label: "Out",
    income: 5800,
    expenses: 4120,
    history: [0, 690, 520, 860, 750, 1240, 1450, 1060, 1380, 1200, 1590],
  },
  {
    label: "Nov",
    income: 6100,
    expenses: 3690,
    history: [0, 480, 310, 1150, 930, 1450, 1310, 1830, 2140, 1850, 2110],
  },
  {
    label: "Dez",
    income: 7450,
    expenses: 4360,
    history: [0, 610, 420, 960, 810, 1690, 1440, 1810, 2410, 2210, 2570],
  },
];
const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const previewClass = "min-w-0 scroll-mt-6 rounded-3xl border border-primary/30 bg-linear-to-br from-primary/10 via-card to-card p-4 shadow-[0_0_100px_-20px] shadow-primary/15 sm:p-8";

const monthButtonClass =
  "cursor-pointer rounded-full min-h-10 px-2.5 sm:px-3 text-xs font-semibold aria-[pressed=false]:hover:text-success aria-pressed:bg-primary aria-pressed:text-primary-foreground motion-safe:transition-colors";

export function Preview() {
  const [month, select] = useState(months[2]);
  const balance = month.income - month.expenses;
  const amount = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);

  useGSAP(
    () => {
      const node = amount.current;
      const counter = { value: previous.current };
      previous.current = balance;
      if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.to(counter, {
        value: balance,
        duration: 0.65,
        ease: "power2.out",
        onUpdate() {
          node.textContent = currency.format(Math.round(counter.value));
        },
      });
    },
    { dependencies: [balance], revertOnUpdate: true },
  );

  return (
    <section id="demonstracao" tabIndex={-1} aria-label="Demonstração do saldo mensal" className={previewClass}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-muted-foreground sm:text-sm">Simulação</p>
        <div className="flex rounded-full bg-background p-1">
          {months.map((item) => (
            <button type="button" key={item.label} aria-pressed={item === month} onClick={() => select(item)} className={monthButtonClass}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mt-5 text-sm text-muted-foreground">Saldo do mês</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
          <span aria-hidden ref={amount}>
            {currency.format(balance)}
          </span>
          <span className="sr-only" aria-live="polite">
            Saldo de {month.label}: {currency.format(balance)}
          </span>
        </p>
        <Chart key={month.label} currency={currency} points={[...month.history, balance]} />
        <dl className="grid grid-cols-2 gap-2 border-t border-border pt-5">
          {[
            {
              label: "Entradas",
              value: month.income,
              Icon: ArrowDownLeft,
              color: "text-success",
            },
            {
              label: "Saídas",
              value: month.expenses,
              Icon: ArrowUpRight,
              color: "text-expense",
            },
          ].map(({ label, value, Icon, color }) => (
            <div key={label}>
              <dt className="flex items-center gap-1 text-sm text-muted-foreground">
                <Icon size={18} aria-hidden className={color} />
                {label}
              </dt>
              <dd className="mt-1 text-[clamp(0.75rem,3.6vw,1rem)] font-semibold tabular-nums sm:text-xl">{currency.format(value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
