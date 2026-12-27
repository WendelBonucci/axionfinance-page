import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { SectionLink } from "@/components/ui/SectionLink";

const imageSizes = "(min-width: 1280px) 560px, (min-width: 768px) 46vw, 94vw";

export function About() {
  return (
    <section id="sobre" tabIndex={-1} className="grid items-center gap-9 py-16 md:grid-cols-2 lg:gap-16 lg:py-28">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-card md:h-full md:max-h-[35rem] md:w-full">
        <Image src="/images/analise-mensal.webp" alt="Mulher analisando as movimentações do mês em um notebook" fill sizes={imageSizes} className="object-cover" />
      </div>
      <div>
        <p className="mb-4 text-sm font-semibold text-success">Sobre o Axion</p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">A história por trás do Axion Finance</h2>
        <div className="mt-6 space-y-4 leading-7 text-muted-foreground lg:text-lg lg:leading-8">
          <p>Você abre o aplicativo do banco, confere o saldo e lembra que a fatura ainda vai vencer. Quanto desse dinheiro está realmente disponível?</p>
          <p>Foi para responder a essa pergunta que Wendell Bonucci criou o Axion Finance. A ideia era reunir em uma só tela o que antes exigia abrir vários aplicativos e fazer contas à mão.</p>
          <p>Com as entradas, os gastos e os próximos vencimentos lado a lado, fica mais fácil decidir o que comprar agora e quanto guardar para depois.</p>
        </div>
        <SectionLink href="#recursos" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-success hover:underline">
          Conhecer as soluções <ArrowDown aria-hidden size={17} />
        </SectionLink>
      </div>
    </section>
  );
}
