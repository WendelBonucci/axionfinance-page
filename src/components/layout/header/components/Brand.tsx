import Image from "next/image";
import { SectionLink } from "@/components/ui/SectionLink";

const iconClass = "motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110";

const titleClass = "group-hover:text-success motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:translate-x-1";

export function Brand() {
  return (
    <SectionLink href="#inicio" className="group flex items-center gap-2 text-base sm:text-xl font-bold tracking-tight">
      <Image alt="" className={iconClass} src="/icon.svg" width={32} height={32} unoptimized />
      <span className={titleClass}>
        Axion<span className="max-[440px]:sr-only font-normal text-muted-foreground group-hover:text-foreground"> Finance</span>
      </span>
    </SectionLink>
  );
}
