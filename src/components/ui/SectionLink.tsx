"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type SectionLinkProps = {
  href: `#${string}`;
  className: string;
  children: ReactNode;
};

export function SectionLink({ href, className, children }: SectionLinkProps) {
  // O Next faz a rolagem da seção, mas mantém o foco no link de origem.
  function focusSection() {
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  return (
    <Link href={href} className={className} onNavigate={focusSection}>
      {children}
    </Link>
  );
}
