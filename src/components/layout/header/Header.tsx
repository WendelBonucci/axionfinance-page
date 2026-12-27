import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionLink } from "@/components/ui/SectionLink";
import { appUrl } from "@/lib/seo/site";
import { Brand } from "./components/Brand";
import { Interprise } from "./components/Interprise";
import { Navigation } from "./components/Navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <SectionLink href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:z-10 focus:bg-card focus:p-4">
        Pular para o conteúdo
      </SectionLink>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-2 px-3 py-2 sm:px-5 lg:px-8 lg:py-4 xl:px-12">
        <Brand />
        <Navigation>
          <div className="flex items-center gap-1 sm:gap-3">
            <Link href={appUrl} className="flex min-h-11 items-center gap-1 rounded-full bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-success sm:px-5 sm:text-sm">
              Entrar <ArrowUpRight aria-hidden size={16} />
            </Link>
            <div className="hidden lg:block">
              <Interprise />
            </div>
          </div>
        </Navigation>
      </div>
    </header>
  );
}
