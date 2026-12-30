# Vision Solutions

Site institucional da **Vision Solutions** — engenharia de software sob encomenda e sistemas verticais em São Luís, MA.

## Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript estrito
- **Cena 3D & Coreografia:** Three.js (`RoomEnvironment`, `RoundedBoxGeometry`, PBR studio lighting) + GSAP (`ScrollTrigger`) + Lenis
- **Estilo:** Tailwind CSS 3.4 + paleta arquitetônica clara (`#F4F4F1`, `#EAEAE5`, `#111114`, `#274060`)
- **Tipografia:** `Plus Jakarta Sans`, `Geist` e `Geist_Mono` via `next/font/google`
- **Acessibilidade:** Fallback estático automático e desativação de timelines sob `prefers-reduced-motion: reduce`

## Sistemas Próprios (`src/data/saas-products.ts`)

1. **TorqueOS** (`/produtos/torqueos`) — ERP Automotivo
2. **MesaGo** (`/produtos/mesago`) — Gestão para Restaurantes e Gastronomia
3. **Emittee** (`/produtos/emittee`) — Emissão e Diagnóstico Fiscal SEFAZ
4. **Retail-OS** (`/produtos/retail-os`) — ERP para Varejo e Comércio
5. **BarberCRM** (`/produtos/barbercrm`) — CRM e Gestão para Barbearias
6. **SynDent** (`/produtos/syndent`) — SaaS para Clínicas Odontológicas

## Rotas Principais

- `/` — Experiência contínua 3D focada em software sob encomenda (pouso do Monólito Vision sobre o nome, viagem pelas camadas flutuantes e acoplamento no pires 3D do rodapé)
- `/produtos` — Catálogo filtrável dos 6 sistemas próprios
- `/produtos/[slug]` — Páginas estáticas (`generateStaticParams`) para cada sistema
- `/servicos` — Engenharia sob encomenda e fluxo de entregas
- `/tecnologia` — Arquitetura em 5 camadas e stack real
- `/sobre` — Posicionamento e princípios de engenharia
- `/contato` — Formulário com suporte a `?assunto=[slug]` e canais diretos (`src/data/contact.ts`)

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
