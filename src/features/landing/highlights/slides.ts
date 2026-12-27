import {
  ArrowDownToLine,
  CalendarCheck2,
  ChartNoAxesCombined,
  CreditCard,
  Wallet,
} from "lucide-react";

export const slides = [
  {
    title: "Controle financeiro",
    message: "Quanto você pode gastar hoje?",
    text: "Confira o saldo de cada conta e veja o que ainda precisa pagar até o fim do mês.",
    Icon: Wallet,
  },
  {
    title: "Contas a pagar",
    message: "O boleto vence amanhã?",
    text: "Agende um lembrete por e-mail e marque a conta como paga assim que resolver.",
    Icon: CalendarCheck2,
  },
  {
    title: "Relatórios",
    message: "Para onde foi o seu dinheiro?",
    text: "Escolha o período e confira as entradas e saídas de cada banco para entender seus gastos.",
    Icon: ChartNoAxesCombined,
  },
  {
    title: "Cartões de crédito",
    message: "Quanto já entrou na fatura?",
    text: "Confira as compras de cada cartão e acompanhe o limite usado antes da próxima compra.",
    Icon: CreditCard,
  },
  {
    title: "Contas a receber",
    message: "Qual é a próxima entrada?",
    text: "Registre o que espera receber e confira quais pagamentos ainda estão pendentes.",
    Icon: ArrowDownToLine,
  },
];
