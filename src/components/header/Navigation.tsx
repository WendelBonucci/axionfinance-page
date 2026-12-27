const links = [
  { href: "#recursos", label: "Recursos" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export function Navigation() {
  return (
    <nav
      aria-label="Principal"
      className="order-last flex w-full justify-center gap-8 text-sm font-medium text-muted-foreground sm:order-none sm:w-auto"
    >
      {links.map(({ href, label }) => (
        <a className="py-3 hover:text-primary" key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}
