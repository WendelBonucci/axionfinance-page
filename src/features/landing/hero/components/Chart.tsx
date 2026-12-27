import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MoveHorizontal } from "lucide-react";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

const days = [1, 4, 7, 9, 12, 14, 17, 20, 22, 25, 28, 30];
const monthEnd = days.length - 1;

export function Chart({ points, currency }: { points: readonly number[]; currency: Intl.NumberFormat }) {
  const [index, setIndex] = useState(monthEnd);
  const graph = useRef<HTMLDivElement>(null);
  const line = points.map((value, i) => `${(i * 480) / monthEnd},${140 - value * 0.04}`).join(" ");
  const x = (index * 480) / monthEnd;
  const y = 140 - points[index] * 0.04;
  const label = `Dia ${days[index]} · ${currency.format(points[index])}`;

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".balance-line", { strokeDashoffset: 1, duration: 0.8, ease: "power2.out" });
      gsap.from(".balance-fill", { opacity: 0, duration: 0.6, delay: 0.15 });
    },
    { scope: graph },
  );

  return (
    <div ref={graph} className="group relative my-5">
      <svg aria-hidden="true" viewBox="0 0 480 150" className="w-full overflow-visible">
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop stopColor="currentColor" className="text-primary" stopOpacity=".38" />
            <stop offset="1" stopOpacity="0" className="text-primary" stopColor="currentColor" />
          </linearGradient>
        </defs>
        <path d="M0 30H480M0 80H480M0 130H480" className="stroke-border" strokeDasharray="4 5" />
        <polygon className="balance-fill" points={`0,150 ${line} 480,150`} fill="url(#area)" />
        <polyline points={line} pathLength="1" strokeDasharray="1" className="balance-line fill-none stroke-success stroke-3" strokeLinejoin="round" />
        <path d={`M${x} ${y}V150`} className="stroke-success/60" strokeDasharray="4 5" />
        <circle cx={x} cy={y} r="6" className="fill-success stroke-primary/25 stroke-[12]" />
      </svg>
      <input
        aria-label="Consultar saldo por dia"
        title="Arraste para consultar o saldo por dia"
        aria-valuetext={label}
        type="range"
        min={0}
        max={monthEnd}
        value={index}
        onChange={(event) => setIndex(event.currentTarget.valueAsNumber)}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <div aria-hidden="true" className="mt-2 flex items-center justify-between gap-1 text-xs tabular-nums text-muted-foreground">
        <span>01</span>
        <span className="flex items-center gap-2 rounded-full bg-background/70 px-3 py-1.5 font-medium text-success group-focus-within:ring-2 group-focus-within:ring-ring">
          <MoveHorizontal size={15} />
          {label}
        </span>
        <span>30</span>
      </div>
    </div>
  );
}
