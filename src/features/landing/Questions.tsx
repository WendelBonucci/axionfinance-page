import { Plus } from "lucide-react";

const questions = [
  [
    "Como começo a organizar minhas finanças?",
    "Entre com o Google ou crie uma conta com e-mail e senha. Cadastre seu banco, informe o saldo inicial e registre suas entradas e saídas.",
  ],
  [
    "Posso acompanhar valores a receber?",
    "Sim. Registre o valor e a data prevista em Contas a Receber. Quando o dinheiro entrar, atualize o status.",
  ],
  [
    "Como o Steve pode me ajudar?",
    "O assistente do Axion ajuda a registrar lançamentos a partir de extratos e a criar contas a pagar. Confira os valores e as datas antes de confirmar.",
  ],
] as const;

export function Questions() {
  return (
    <section
      id="duvidas"
      className="grid items-start gap-6 py-16 md:grid-cols-[1fr_2fr]"
    >
      <h2 className="text-3xl font-semibold tracking-tight">
        Dúvidas frequentes
      </h2>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question} className="group border-b border-border">
            <summary className="flex cursor-pointer items-center justify-between gap-3 py-5 font-semibold hover:text-success">
              {question}
              <Plus
                aria-hidden
                className="shrink-0 text-success group-open:rotate-45 motion-safe:transition-transform"
              />
            </summary>
            <p className="pb-6 leading-7 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
