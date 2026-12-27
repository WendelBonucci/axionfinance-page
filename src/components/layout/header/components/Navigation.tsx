import { SectionLink } from "@/components/ui/SectionLink";

const links = [
  { href: "#demonstracao", label: "Demonstração" },
  { href: "#recursos", label: "Recursos" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export function Navigation() {
  return (
    <nav aria-label="Principal" className="order-last flex w-full justify-between gap-2 text-xs font-medium text-muted-foreground sm:justify-center sm:gap-8 sm:text-sm md:order-none md:w-auto">
      {links.map(({ href, label }) => (
        <SectionLink key={href} href={href} className="flex min-h-11 items-center hover:text-primary">
          {label}
        </SectionLink>
      ))}
    </nav>
  );
}
