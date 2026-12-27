"use client";

import { type ReactNode, useEffect, useState } from "react";
import { SectionLink } from "@/components/ui/SectionLink";

import { Sidebar } from "./Sidebar";

const links = [
  { id: "inicio", label: "Home" },
  { id: "sobre", label: "Sobre" },
  { id: "recursos", label: "Solução" },
  { id: "duvidas", label: "Dúvidas" },
  { id: "contato", label: "Contato" },
] as const;

export function Navigation({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string>("inicio");

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    const header = document.querySelector("header");

    function update(event?: Event) {
      if (event?.type === "focusin" && header?.contains(document.activeElement)) return;
      const top = (header?.offsetHeight ?? 0) + 2;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const readingLine = top + (window.innerHeight - top) * 0.36;
      const current = sections.findLast((section) => section && section.getBoundingClientRect().top <= readingLine);
      // As últimas seções podem dividir a mesma posição final de rolagem.
      const target = sections.find((section) => section?.contains(document.activeElement) && section.getBoundingClientRect().top >= top - 4);
      const aligned = sections.find((section) => section && Math.abs(section.getBoundingClientRect().top - top) <= 4);
      setActive(atEnd ? (target?.id ?? "contato") : (aligned?.id ?? current?.id ?? "inicio"));
    }

    update();
    const observer = new ResizeObserver(() => update());
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("focusin", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("focusin", update);
    };
  }, []);

  return (
    <>
      <nav aria-label="Principal" className="hidden gap-7 text-sm font-medium text-muted-foreground lg:flex xl:gap-9">
        {links.map(({ id, label }) => (
          <SectionLink key={id} href={`#${id}`} current={active === id} className="nav-link relative flex min-h-11 items-center hover:text-success aria-[current]:text-success">
            {label}
          </SectionLink>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        {children}
        <Sidebar links={links} active={active} />
      </div>
    </>
  );
}
