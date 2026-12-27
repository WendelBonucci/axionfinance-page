import Link from "next/link";
import { Brand } from "@/components/layout/header/components/Brand";
import { appUrl } from "@/lib/seo/site";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-border px-5 py-9 lg:px-12">
      <Brand />
      <Link href={appUrl} className="py-2 font-semibold text-success hover:underline">
        Acessar o Axion
      </Link>
    </footer>
  );
}
