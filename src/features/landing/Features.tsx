import { CalendarClock, CreditCard, Wallet } from "lucide-react";

const features = [
  {
    Icon: Wallet,
    title: "Saldo por banco",
    text: "Filtre os lançamentos por conta e confira o saldo de cada dia.",
  },
  {
    Icon: CalendarClock,
    title: "Contas a pagar",
    text: "Agende lembretes por e-mail antes do vencimento e marque o que já pagou.",
  },
  {
    Icon: CreditCard,
    title: "Cartões de crédito",
    text: "Acompanhe as compras de cada cartão e veja quanto do limite já usou.",
  },
];

export function Features() {
  return (
    <section id="recursos" className="border-y border-border py-14">
      <h2 className="text-3xl font-semibold tracking-tight">
        Seu mês em detalhes
      </h2>
      <ul className="mt-9 grid gap-8 md:grid-cols-3">
        {features.map(({ Icon, title, text }) => (
          <li key={title}>
            <Icon aria-hidden size={28} className="text-success" />
            <h3 className="mb-2 mt-4 text-xl font-semibold">{title}</h3>
            <p className="max-w-sm leading-7 text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
