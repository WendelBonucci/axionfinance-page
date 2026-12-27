export const appUrl = "https://www.axionfinance.ia.br/";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = new URL(
  process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:3000"),
);
export const indexable =
  siteUrl.protocol === "https:" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
export const name = "Axion Finance";
export const title = "Axion Finance | Controle financeiro pessoal e gastos";
export const description =
  "Organize suas finanças pessoais com o Axion Finance. Confira saldos por banco, acompanhe gastos no cartão e receba lembretes de contas a pagar.";
