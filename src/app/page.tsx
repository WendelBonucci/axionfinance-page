import { Footer } from "@/components/layout/footer/Footer";
import { Header } from "@/components/layout/header/Header";
import { Features } from "@/features/landing/Features";
import { Hero } from "@/features/landing/hero/Hero";
import { Questions } from "@/features/landing/Questions";
import { homeJsonLd, homeMetadata } from "@/lib/seo/home";

export const metadata = homeMetadata;

export default function Home() {
  return (
    <>
      <script type="application/ld+json">{homeJsonLd}</script>
      <Header />
      <main id="conteudo" tabIndex={-1} className="mx-auto max-w-7xl px-5 lg:px-12">
        <Hero />
        <Features />
        <Questions />
      </main>
      <Footer />
    </>
  );
}
