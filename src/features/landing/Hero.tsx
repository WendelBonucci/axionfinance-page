import { ArrowRight } from "lucide-react";
import { appUrl } from "@/lib/seo/site";
import { Preview } from "./preview/Preview";

export function Hero() {
  return (
    <section
      aria-labelledby="titulo"
      className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:py-28"
    >
      <div>
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-success">
          <span className="h-px w-8 bg-primary" />
          Controle financeiro pessoal
        </p>
        <h1
          id="titulo"
          className="text-balance text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-7xl lg:text-[clamp(3.5rem,5.2vw,4.75rem)]"
        >
          Quanto sobra <span className="text-success">no fim do mês?</span>
        </h1>
        <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Reúna seus saldos, gastos e contas a pagar no Axion Finance. Veja o
          que já saiu e o que ainda vai vencer.
        </p>
        <a
          href={appUrl}
          className="group mt-8 inline-flex items-center gap-5 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground hover:bg-success motion-safe:transition-colors"
        >
          Acessar o Axion{" "}
          <ArrowRight
            aria-hidden
            size={20}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
          />
        </a>
      </div>
      <Preview />
    </section>
  );
}
