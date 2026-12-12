# Vision Solutions

Site institucional e portfólio de produtos da **Vision Solutions** — software house e estúdio de SaaS verticais em São Luís, MA.

## Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript strict
- **Estilo:** Tailwind CSS 3.4 + paleta escura neutra (`#0A0A0B`, `#111113`, `#17171A`, `#EDEDEF`)
- **Tipografia:** `Geist` e `Geist_Mono` via `next/font/google`
- **Movimento:** Framer Motion com suporte a `prefers-reduced-motion`

## Produtos (`src/data/saas-products.ts`)

1. **TorqueOS** (`/produtos/torqueos`) — ERP Automotivo
2. **MesaGo** (`/produtos/mesago`) — Gestão para Restaurantes e Gastronomia
3. **Emittee** (`/produtos/emittee`) — Emissão e Diagnóstico Fiscal SEFAZ
4. **Retail-OS** (`/produtos/retail-os`) — ERP para Varejo e Comércio
5. **BarberCRM** (`/produtos/barbercrm`) — CRM e Gestão para Barbearias
6. **SynDent** (`/produtos/syndent`) — SaaS para Clínicas Odontológicas

## Rotas Principais

- `/` — Home (Hero com TorqueOS, showcase interativo dos 6 produtos, etapas de trabalho, arquitetura por camadas, serviços sob medida e contato)
- `/produtos` — Índice completo dos 6 produtos
- `/produtos/[slug]` — Detalhes estáticos (`generateStaticParams`) para cada produto
- `/servicos` — Engenharia sob medida e etapas de trabalho
- `/tecnologia` — Arquitetura em 5 camadas e padrões de código
- `/sobre` — Posicionamento e princípios
- `/contato` — Formulário com suporte a `?interesse=[slug]` e canais diretos (`src/data/contact.ts`)

## Desenvolvimento

```bash
npm install
npm run dev
```

Validações antes de publicar:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

> **Nota sobre contatos:** `src/data/contact.ts` mantém valores de exemplo marcados como `PLACEHOLDER` para revisão antes do deploy definitivo.
