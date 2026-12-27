"use client";

import { ChevronRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef } from "react";
import { SectionLink } from "@/components/ui/SectionLink";
import { Interprise } from "./Interprise";

type SidebarProps = {
  links: readonly { id: string; label: string }[];
  active: string;
};

const triggerClass = "grid size-11 cursor-pointer place-items-center rounded-full border border-border hover:text-success lg:hidden";
const linkClass = "flex min-h-14 items-center justify-between rounded-2xl px-4 font-medium hover:bg-white/5 aria-[current]:bg-primary/10 aria-[current]:text-success";
const panelClass =
  "sidebar fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(88vw,23rem)] max-w-none overflow-y-auto overscroll-contain border-l border-border bg-background text-foreground";

export function Sidebar({ links, active }: SidebarProps) {
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop() {
      if (!desktop.matches) return;
      panel.current?.querySelector<HTMLDialogElement>("dialog[open]")?.close();
      panel.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function close() {
    panel.current?.close();
  }

  function closeOnBackdrop(event: PointerEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) close();
  }

  return (
    <>
      <button type="button" aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => panel.current?.showModal()} className={triggerClass}>
        <Menu aria-hidden size={21} />
      </button>
      <dialog ref={panel} aria-label="Menu principal" className={panelClass} onPointerDown={closeOnBackdrop}>
        <div className="flex min-h-full flex-col px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <div className="flex items-center gap-2 font-bold tracking-tight">
              <Image src="/icon.svg" alt="" width={30} height={30} unoptimized />
              <span>
                Axion <span className="font-normal text-muted-foreground">Finance</span>
              </span>
            </div>
            <button type="button" aria-label="Fechar menu" onClick={close} className="grid size-11 cursor-pointer place-items-center rounded-full border border-border hover:text-success">
              <X aria-hidden size={21} />
            </button>
          </div>
          <nav aria-label="Principal" className="my-6 grid gap-1">
            {links.map(({ id, label }) => (
              <SectionLink key={id} href={`#${id}`} current={active === id} onSelect={close} className={linkClass}>
                {label}
                <ChevronRight aria-hidden size={18} />
              </SectionLink>
            ))}
          </nav>
          <div className="mt-auto border-t border-border pt-5">
            <Interprise />
          </div>
        </div>
      </dialog>
    </>
  );
}
