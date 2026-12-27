import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionLink } from "@/components/ui/SectionLink";
import { appUrl } from "@/lib/seo/site";
import { Brand } from "./components/Brand";
import { Navigation } from "./components/Navigation";

export function Header() {
  return (
    <header id="inicio" tabIndex={-1} className="border-b border-border">
      <SectionLink href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:z-10 focus:bg-card focus:p-4">
        Pular para o conteúdo
      </SectionLink>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-1 px-4 pt-3 sm:px-5 md:py-5 lg:px-12">
        <Brand />
        <Navigation />
        <Link href={appUrl} className="flex items-center gap-2 rounded-full border border-primary/60 min-h-11 px-3 py-2 sm:px-5 text-sm font-semibold text-success hover:bg-primary/10">
          Entrar <ArrowUpRight aria-hidden size={17} />
        </Link>
      </div>
    </header>
  );
}
