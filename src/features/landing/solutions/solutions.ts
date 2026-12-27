import type { LucideIcon } from "lucide-react";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  BellRing,
  CalendarClock,
  CalendarDays,
  ChartNoAxesCombined,
  ChartPie,
  CircleDollarSign,
  ClipboardCheck,
  CreditCard,
  Landmark,
  ListChecks,
  ReceiptText,
  Sparkles,
  Tags,
  Wallet,
} from "lucide-react";

export type Solution = {
  title: string;
  Icon: LucideIcon;
  text: string;
  example: string;
  rows: [string, string][];
  metric?: { percent: number; label: string };
};

const banks: Solution = {
  Icon: Wallet,
  title: "Saldo por banco",
  text: "Filtre seus lançamentos por conta e confira o saldo de cada dia.",
  example: "Saldo de hoje",
  rows: [
    ["Conta principal", "R$ 1.800"],
    ["Outra conta", "R$ 600"],
    ["Total disponível", "R$ 2.400"],
  ],
  metric: { percent: 75, label: "na conta principal" },
};
const bills: Solution = {
  Icon: CalendarClock,
  title: "Contas a pagar",
  text: "Agende lembretes por e-mail antes do vencimento e marque o que já pagou.",
  example: "Internet · R$ 100",
  rows: [
    ["Lembrete por e-mail", "Dia 08"],
    ["Vencimento", "Dia 10"],
    ["Situação", "Pendente"],
  ],
};
const cards: Solution = {
  Icon: CreditCard,
  title: "Cartões de crédito",
  text: "Confira as compras de cada cartão e veja quanto do limite ainda pode usar.",
  example: "Cartão principal",
  rows: [
    ["Limite total", "R$ 3.000"],
    ["Compras", "R$ 1.200"],
    ["Limite disponível", "R$ 1.800"],
  ],
  metric: { percent: 40, label: "do limite usado" },
};
const receipts: Solution = {
  Icon: ArrowDownLeft,
  title: "Contas a receber",
  text: "Acompanhe as datas combinadas e separe o que já recebeu do que falta entrar.",
  example: "Projeto de design",
  rows: [
    ["Valor combinado", "R$ 900"],
    ["Recebido", "R$ 300"],
    ["Falta receber", "R$ 600"],
  ],
  metric: { percent: 33, label: "já recebido" },
};
const reports: Solution = {
  Icon: ChartNoAxesCombined,
  title: "Relatórios",
  text: "Compare entradas e saídas por período e identifique quanto sobrou no mês.",
  example: "Resumo de dezembro",
  rows: [
    ["Entradas", "R$ 7.450"],
    ["Saídas", "R$ 4.360"],
    ["Saldo do mês", "R$ 3.090"],
  ],
  metric: { percent: 59, label: "da renda gasta" },
};
const tasks: Solution = {
  Icon: ListChecks,
  title: "Tarefas",
  text: "Organize suas atividades por prioridade e acompanhe o andamento de cada uma.",
  example: "Rotina da semana",
  rows: [
    ["Pagar aluguel", "Concluída"],
    ["Conferir fatura", "Em andamento"],
    ["Revisar gastos", "A fazer"],
  ],
  metric: { percent: 33, label: "das tarefas feitas" },
};
const categories: Solution = {
  Icon: Tags,
  title: "Categorias",
  text: "Crie categorias com os nomes que fazem sentido para a sua rotina.",
  example: "Gastos da semana",
  rows: [
    ["Alimentação", "R$ 210"],
    ["Transporte", "R$ 90"],
    ["Total", "R$ 300"],
  ],
  metric: { percent: 70, label: "em alimentação" },
};
const entries: Solution = {
  Icon: ReceiptText,
  title: "Lançamentos",
  text: "Registre cada entrada ou saída com data, categoria e conta.",
  example: "Compra no mercado",
  rows: [
    ["Categoria", "Alimentação"],
    ["Conta", "Principal"],
    ["Saída", "R$ 148,90"],
  ],
};
const assistant: Solution = {
  Icon: Sparkles,
  title: "Steve IA",
  text: "Peça ao Steve para criar uma conta a pagar a partir de uma mensagem.",
  example: "“Internet, R$ 100, dia 10”",
  rows: [
    ["Descrição", "Internet"],
    ["Vencimento", "Dia 10"],
    ["Valor", "R$ 100"],
  ],
};
const alerts: Solution = {
  Icon: BellRing,
  title: "Lembretes",
  text: "Escolha o dia e a hora de receber um aviso por e-mail antes de uma conta vencer.",
  example: "Mensalidade",
  rows: [
    ["Vencimento", "Dia 15"],
    ["Aviso", "Dia 13, às 9h"],
    ["Canal", "E-mail"],
  ],
};
const checks: Solution = {
  Icon: ClipboardCheck,
  title: "Checklists",
  text: "Divida uma tarefa em etapas e marque o que já concluiu.",
  example: "Fechar o mês",
  rows: [
    ["Conferir saldos", "Feito"],
    ["Revisar categorias", "Feito"],
    ["Exportar relatório", "Pendente"],
  ],
  metric: { percent: 67, label: "das etapas feitas" },
};
const calendar: Solution = {
  Icon: CalendarDays,
  title: "Calendário",
  text: "Escolha uma data para consultar as movimentações daquele dia.",
  example: "Dia 12",
  rows: [
    ["Pagamento recebido", "+ R$ 850"],
    ["Supermercado", "− R$ 190"],
    ["Resultado", "+ R$ 660"],
  ],
};
const daily: Solution = {
  Icon: Landmark,
  title: "Saldo diário",
  text: "Acompanhe como o dinheiro que já estava na conta muda com cada lançamento.",
  example: "Evolução do saldo",
  rows: [
    ["Saldo anterior", "R$ 1.200"],
    ["Aluguel", "− R$ 900"],
    ["Saldo final", "R$ 300"],
  ],
  metric: { percent: 25, label: "do saldo inicial" },
};
const exchange: Solution = {
  Icon: ArrowLeftRight,
  title: "Câmbio",
  text: "Compare o dólar e o euro com o real antes de uma compra internacional.",
  example: "Cotação ilustrativa",
  rows: [
    ["US$ 1", "R$ 5,00"],
    ["€ 1", "R$ 6,00"],
    ["US$ 20", "R$ 100,00"],
  ],
};
const expenses: Solution = {
  Icon: ChartPie,
  title: "Gastos por categoria",
  text: "Veja quais despesas têm mais peso no seu mês.",
  example: "Despesas de março",
  rows: [
    ["Moradia", "R$ 1.200"],
    ["Outras despesas", "R$ 800"],
    ["Total", "R$ 2.000"],
  ],
  metric: { percent: 60, label: "em moradia" },
};
const income: Solution = {
  Icon: CircleDollarSign,
  title: "Entradas",
  text: "Confira quanto entrou em cada conta no período que você escolheu.",
  example: "Receitas do mês",
  rows: [
    ["Salário", "R$ 4.000"],
    ["Freelance", "R$ 1.000"],
    ["Total recebido", "R$ 5.000"],
  ],
  metric: { percent: 20, label: "de renda extra" },
};
export const groups = [
  {
    title: "Organizar",
    items: [banks, entries, categories, cards, tasks, assistant],
  },
  { title: "Planejar", items: [bills, receipts, alerts, calendar, checks] },
  { title: "Analisar", items: [reports, daily, expenses, income, exchange] },
];
