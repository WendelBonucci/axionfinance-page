import Image from "next/image";
import { SectionLink } from "@/components/ui/SectionLink";

export function Brand() {
  return (
    <SectionLink href="#inicio" className="flex items-center gap-2 text-base sm:text-xl font-bold tracking-tight">
      <Image alt="" src="/icon.svg" width={32} height={32} unoptimized />
      <span>
        Axion<span className="font-normal text-muted-foreground"> Finance</span>
      </span>
    </SectionLink>
  );
}
