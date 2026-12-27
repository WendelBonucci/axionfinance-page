import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionLink } from "@/components/ui/SectionLink";
import { appUrl } from "@/lib/seo/site";
import { Preview } from "./components/Preview";

const accessButtonClass =
  "group inline-flex w-full items-center justify-center sm:w-auto gap-5 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground hover:bg-success motion-safe:transition-colors";

export function Hero() {
  return (
    <section id="inicio" tabIndex={-1} aria-labelledby="titulo" className="mx-auto grid max-w-xl items-center gap-8 py-6 sm:gap-10 sm:py-10 lg:gap-12 lg:max-w-none lg:grid-cols-2 lg:py-24 xl:py-28">
      <Preview />
      <div className="hero-copy text-center lg:order-first lg:text-left">
        <p className="mb-5 flex items-center justify-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-success sm:text-xs lg:justify-start">
          <span className="size-2 rounded-full bg-primary shadow-[0_0_14px] shadow-primary" />
          Controle financeiro pessoal
        </p>
        <h1 id="titulo" className="text-balance text-[clamp(2rem,9.5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.055em] lg:text-[clamp(3rem,4.8vw,4.75rem)]">
          Quanto sobra <span className="block text-success">no fim do mês?</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          Acompanhe o saldo de cada banco, confira os gastos no cartão e receba lembretes antes das contas vencerem.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
          <Link href={appUrl} className={accessButtonClass}>
            Acessar o Axion
            <ArrowRight aria-hidden size={20} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
          <SectionLink href="#recursos" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-success">
            Ver recursos <ArrowDown aria-hidden size={16} />
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
