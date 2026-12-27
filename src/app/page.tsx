import { Brand } from "@/components/layout/header/components/Brand";
import { Header } from "@/components/layout/header/Header";
import { Features } from "@/features/landing/Features";
import { Hero } from "@/features/landing/Hero";
import { Questions } from "@/features/landing/Questions";
import { homeJsonLd, homeMetadata } from "@/lib/seo/home";
import { appUrl } from "@/lib/seo/site";

export const metadata = homeMetadata;
export default function Home() {
  return (
    <>
      <script type="application/ld+json">{homeJsonLd}</script>
      <Header />
      <main id="conteudo" className="mx-auto max-w-7xl px-5 lg:px-12">
        <Hero />
        <Features />
        <Questions />
      </main>
      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-border px-5 py-9 lg:px-12">
        <Brand />
        <a
          className="py-2 font-semibold text-success hover:underline"
          href={appUrl}
        >
          Acessar o Axion
        </a>
      </footer>
    </>
  );
}
