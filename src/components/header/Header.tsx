import { ArrowUpRight } from "lucide-react";
import { appUrl } from "@/lib/seo/site";
import { Brand } from "./Brand";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header id="inicio" className="border-b border-border">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:z-10 focus:bg-card focus:p-4"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-1 px-4 pt-3 sm:px-5 md:py-5 lg:px-12">
        <Brand />
        <Navigation />
        <a
          href={appUrl}
          className="flex items-center gap-2 rounded-full border border-primary/60 min-h-11 px-3 py-2 sm:px-5 text-sm font-semibold text-success hover:bg-primary/10"
        >
          Entrar <ArrowUpRight aria-hidden size={17} />
        </a>
      </div>
    </header>
  );
}
