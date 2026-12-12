# Vision Solutions

Site institucional e portfólio de produtos da **Vision Solutions** — software house e estúdio de SaaS verticais em São Luís, MA.

## Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript strict
- **Estilo:** Tailwind CSS 3.4 + tokens escuros editoriais (`#0A0A0B`, `#111113`, acento `#FF6A3D`)
- **Tipografia:** `Geist`, `Geist_Mono` e `Instrument_Serif` via `next/font/google`
- **Movimento:** Framer Motion com suporte completo a `prefers-reduced-motion`

## Produtos Ativos (`src/data/saas-products.ts`)

1. **TorqueOS** (`/produtos/torqueos`) — ERP Automotivo (`Em produção`)
2. **MesaGo** (`/produtos/mesago`) — Gestão para Restaurantes & Gastronomia (`Em produção`)
3. **Emittee** (`/produtos/emittee`) — Emissão & Diagnóstico Fiscal SEFAZ (`Beta`)
4. **Retail-OS** (`/produtos/retail-os`) — ERP para Varejo & Comércio (`Em produção`)
5. **BarberCRM** (`/produtos/barbercrm`) — CRM & Gestão para Barbearias (`Em produção`)
6. **SynDent** (`/produtos/syndent`) — SaaS para Clínicas Odontológicas (`Piloto`)

## Rotas Principais

- `/` — Home editorial (Hero com TorqueOS, faixa de portfólio, showcase interativo dos 6 produtos, processo em 4 etapas, spec sheet técnico, serviços sob medida e CTA)
- `/produtos` — Índice completo dos 6 produtos
- `/produtos/[slug]` — Ficha técnica estática (`generateStaticParams`) para cada produto
- `/servicos` — Engenharia sob medida e metodologia
- `/tecnologia` — Arquitetura em 5 camadas e padrões de código
- `/sobre` — Posicionamento e princípios
- `/contato` — Formulário técnico com suporte a `?interesse=[slug]` e canais diretos (`src/data/contact.ts`)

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
