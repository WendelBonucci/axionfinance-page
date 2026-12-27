"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type SectionLinkProps = {
  href: `#${string}`;
  className: string;
  children: ReactNode;
  current?: boolean;
  onSelect?: () => void;
};

export function SectionLink({ href, className, current, onSelect, children }: SectionLinkProps) {
  // O Next faz a rolagem da seção, mas mantém o foco no link de origem.
  function focusSection() {
    onSelect?.();
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  return (
    <Link href={href} className={className} aria-current={current ? "location" : undefined} onNavigate={focusSection}>
      {children}
    </Link>
  );
}
