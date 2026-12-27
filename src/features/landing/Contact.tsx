import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Contact() {
  return (
    <section id="contato" tabIndex={-1} className="flex flex-wrap items-center justify-between gap-7 border-t border-border py-16">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight">Fale com o Axion</h2>
        <p className="mt-3 text-muted-foreground">Tem uma dúvida ou sugestão? Envie uma mensagem pelo Instagram.</p>
      </div>
      <Link href="https://www.instagram.com/axion.finance.app/" className="flex items-center gap-2 rounded-full border border-primary/60 px-5 py-3 font-semibold text-success hover:bg-primary/10">
        @axion.finance.app <ArrowUpRight aria-hidden size={18} />
      </Link>
    </section>
  );
}
