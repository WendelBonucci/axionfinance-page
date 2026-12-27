import { Contours } from "./components/Contours";
import { Explorer } from "./components/Explorer";

export function Solutions() {
  return (
    <section id="recursos" aria-labelledby="solutions-heading" tabIndex={-1} className="solutions relative isolate mb-16 overflow-hidden px-4 py-16 text-center sm:py-24 lg:mb-24">
      <Contours />
      <h2 id="solutions-heading" className="mx-auto max-w-3xl text-balance text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        <span className="font-semibold text-success">Tudo para cuidar</span> do seu dinheiro em um só lugar
      </h2>
      <Explorer />
    </section>
  );
}
