import Image from "next/image";

export default function Loading() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background">
      <output className="flex flex-col items-center gap-5">
        <span className="relative grid size-20 place-items-center">
          <span className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-success motion-safe:animate-spin" />
          <Image src="/icon.svg" alt="" width={42} height={42} unoptimized />
        </span>
        <span className="text-sm font-medium text-muted-foreground">Carregando o Axion Finance…</span>
      </output>
    </main>
  );
}
