import { ArrowDownLeft, CalendarClock, ChartNoAxesCombined, CreditCard, ListChecks, Plus, Wallet } from "lucide-react";

const features = [
  {
    Icon: Wallet,
    title: "Saldo por banco",
    text: "Filtre seus lançamentos por conta e confira o saldo de cada dia.",
    example: "Saldo de hoje",
    rows: [
      ["Conta principal", "R$ 1.800"],
      ["Outra conta", "R$ 600"],
      ["Total disponível", "R$ 2.400"],
    ],
  },
  {
    Icon: CalendarClock,
    title: "Contas a pagar",
    text: "Agende lembretes por e-mail antes do vencimento e marque o que já pagou.",
    example: "Internet · R$ 100",
    rows: [
      ["Lembrete por e-mail", "Dia 08"],
      ["Vencimento", "Dia 10"],
      ["Situação", "Pendente"],
    ],
  },
  {
    Icon: CreditCard,
    title: "Cartões de crédito",
    text: "Confira as compras de cada cartão e veja quanto do limite ainda pode usar.",
    example: "Cartão principal",
    rows: [
      ["Limite total", "R$ 3.000"],
      ["Compras", "R$ 1.200"],
      ["Limite disponível", "R$ 1.800"],
    ],
  },
  {
    Icon: ArrowDownLeft,
    title: "Contas a receber",
    text: "Acompanhe as datas combinadas e separe o que já recebeu do que falta entrar.",
    example: "Projeto de design",
    rows: [
      ["Valor combinado", "R$ 900"],
      ["Recebido", "R$ 300"],
      ["Falta receber", "R$ 600"],
    ],
  },
  {
    Icon: ChartNoAxesCombined,
    title: "Relatórios",
    text: "Compare entradas e saídas por período e identifique quanto sobrou no mês.",
    example: "Resumo de dezembro",
    rows: [
      ["Entradas", "R$ 7.450"],
      ["Saídas", "R$ 4.360"],
      ["Saldo do mês", "R$ 3.090"],
    ],
  },
  {
    Icon: ListChecks,
    title: "Tarefas",
    text: "Organize suas atividades por prioridade e acompanhe o andamento de cada uma.",
    example: "Rotina da semana",
    rows: [
      ["Pagar aluguel", "Concluída"],
      ["Conferir fatura", "Em andamento"],
      ["Revisar gastos", "A fazer"],
    ],
  },
];

const cardClass = "group rounded-3xl border border-border bg-card hover:border-primary/60 open:border-primary motion-safe:transition-colors";

export function Features() {
  return (
    <section id="recursos" tabIndex={-1} className="border-t border-border py-16 lg:py-24">
      <p className="mb-4 text-sm font-semibold text-success">Soluções</p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">Seu mês em detalhes</h2>
      <p className="mt-4 text-muted-foreground">Selecione uma solução para ver um exemplo com dados fictícios.</p>
      <div className="mt-9 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ Icon, title, text, example, rows }) => (
          <details key={title} className={cardClass}>
            <summary className="flex min-h-56 cursor-pointer list-none flex-col rounded-3xl p-6 xl:p-8 [&::-webkit-details-marker]:hidden">
              <span className="mb-6 flex items-center justify-between">
                <Icon aria-hidden size={30} className="text-success motion-safe:transition-transform motion-safe:group-hover:scale-110" />
                <Plus aria-hidden size={22} className="text-muted-foreground group-open:rotate-45 group-open:text-success motion-safe:transition-transform" />
              </span>
              <span className="text-xl font-semibold">{title}</span>
              <span className="mt-2 leading-7 text-muted-foreground">{text}</span>
            </summary>
            <div className="mx-5 mb-5 rounded-2xl bg-background p-4 text-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2">
              <h3 className="mb-4 font-semibold">{example}</h3>
              <dl className="space-y-2">
                {rows.map(([label, value]) => (
                  <div key={label} className="flex flex-wrap justify-between gap-1 text-muted-foreground last:border-t last:border-border last:pt-3 last:text-success">
                    <dt>{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
