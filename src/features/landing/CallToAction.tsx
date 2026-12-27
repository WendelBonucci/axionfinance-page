import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { appUrl } from "@/lib/seo/site";

export function CallToAction() {
  return (
    <section aria-labelledby="comecar" className="flex flex-wrap items-center justify-between gap-7 rounded-3xl bg-success px-6 py-10 text-primary-foreground sm:p-12 lg:p-16">
      <div className="max-w-xl">
        <h2 id="comecar" className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Planeje seu mês com o Axion
        </h2>
        <p className="mt-4 max-w-md leading-7">Comece pelo saldo de hoje. Depois, adicione as contas que ainda vão vencer.</p>
      </div>
      <Link href={appUrl} className="group inline-flex items-center gap-5 rounded-full bg-background px-6 py-4 font-semibold text-foreground hover:text-success">
        Começar agora <ArrowRight aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" size={20} />
      </Link>
    </section>
  );
}
