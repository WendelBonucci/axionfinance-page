# Axion Finance — landing page

Página pública em português com Next.js App Router, TypeScript e Tailwind. Os saldos da demonstração são fictícios. A página não consulta contas reais.

## Desenvolvimento

Com Node 24 e npm, execute `npm ci` e `npm run dev`. Para validar a produção, use `npm run lint`, `npm run build` e `npm start`. O build baixa a fonte Montserrat com next/font e a serve localmente.

## Domínios e indexação

A origem pública vem de `VERCEL_PROJECT_PRODUCTION_URL`, fornecida pela Vercel. Para mudar o domínio, configure `SITE_URL` com a origem HTTPS completa antes de gerar outro build. Sem essas variáveis a origem é local e a indexação fica desativada. Previews da Vercel recebem noindex. O link do aplicativo é independente e permanece em https://www.axionfinance.ia.br/.

Confira a raiz, /robots.txt, /sitemap.xml e /opengraph-image no domínio publicado. Verifique a tag canonical e o JSON-LD no código-fonte. Meça os Core Web Vitals após a publicação.

## Estrutura

- `src/app` reúne as rotas, os metadados de arquivo, a fonte e os tokens da marca.
- `src/components/layout` contém o cabeçalho e o rodapé em pastas próprias. Os componentes internos do cabeçalho ficam em `header/components`. Componentes genéricos ficam em `src/components/ui`.
- `src/features/landing` contém as seções e a demonstração interativa em `hero/components`.
- `src/lib/seo` centraliza endereços, metadados e dados estruturados.

A interface usa Tailwind. O renderizador de imagem social do Next usa estilos próprios para gerar o PNG sem carregar a folha CSS da página.

O Biome usa até 200 colunas em TSX para manter atributos como `href` e `className` na mesma linha. Execute `npm run format` para aplicar o padrão.
