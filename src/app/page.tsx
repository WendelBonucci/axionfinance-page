import { Footer } from "@/components/layout/footer/Footer";
import { Header } from "@/components/layout/header/Header";
import { About } from "@/features/landing/About";
import { CallToAction } from "@/features/landing/CallToAction";
import { Contact } from "@/features/landing/Contact";
import { Hero } from "@/features/landing/hero/Hero";
import { Highlights } from "@/features/landing/highlights/Highlights";
import { Questions } from "@/features/landing/Questions";
import { ResourceRibbon } from "@/features/landing/ResourceRibbon";
import { Solutions } from "@/features/landing/solutions/Solutions";
import { homeJsonLd, homeMetadata } from "@/lib/seo/home";

const container = "mx-auto max-w-7xl px-5 lg:px-12";

export const metadata = homeMetadata;

export default function Home() {
  return (
    <>
      <script type="application/ld+json">{homeJsonLd}</script>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <div className={container}>
          <Hero />
          <ResourceRibbon />
          <Highlights />
          <About />
        </div>
        <Solutions />
        <div className={container}>
          <CallToAction />
          <Questions />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
