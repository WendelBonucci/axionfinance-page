export function About() {
  return (
    <section id="sobre" tabIndex={-1} className="grid gap-7 border-t border-border py-16 md:grid-cols-[1fr_2fr]">
      <div>
        <p className="mb-3 text-sm font-semibold text-success">Sobre o Axion</p>
        <h2 className="text-3xl font-semibold tracking-tight">Como tudo começou</h2>
      </div>
      <div className="max-w-2xl space-y-4 leading-7 text-muted-foreground">
        <p>Wendell Bonucci criou o Axion Finance para responder a uma pergunta simples. Depois de pagar as contas e a fatura do cartão, quanto ainda dá para gastar?</p>
        <p>
          O objetivo é reunir o que costuma ficar espalhado entre aplicativos de bancos, cartões e lembretes. Assim, você consegue planejar o mês com o saldo de hoje e os compromissos que vêm pela
          frente.
        </p>
      </div>
    </section>
  );
}
