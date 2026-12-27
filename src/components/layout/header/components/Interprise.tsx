"use client";

import { Building2, X } from "lucide-react";
import { useId, useRef } from "react";

const triggerClass = "flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-xs font-semibold hover:border-primary hover:text-success sm:px-4 sm:text-sm";

const dialogClass = "fixed inset-0 m-auto w-[min(26rem,90vw)] rounded-3xl border border-border bg-card p-7 text-foreground backdrop:bg-black/70";

export function Interprise() {
  const title = useId();
  const info = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className={triggerClass}>
        <Building2 aria-hidden size={16} className="hidden sm:block" /> Interprise
      </button>
      <dialog ref={dialog} aria-labelledby={title} aria-describedby={info} className={dialogClass}>
        <form method="dialog" className="flex items-center justify-between">
          <Building2 aria-hidden className="text-success" size={30} />
          <button type="submit" aria-label="Fechar" className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-background">
            <X aria-hidden size={20} />
          </button>
        </form>
        <h2 id={title} className="mt-5 text-2xl font-semibold">
          Axion Interprise
        </h2>
        <p id={info} className="mt-3 leading-7 text-muted-foreground">
          O modo para empresas está em desenvolvimento. Avisaremos por aqui quando estiver disponível.
        </p>
      </dialog>
    </>
  );
}
