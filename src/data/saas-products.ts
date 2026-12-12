export type ProductStatus = "Em produção" | "Beta" | "Piloto";

export interface SaasProduct {
  slug: string;
  order: string;
  name: string;
  category: string;
  status: ProductStatus;
  architecture: string;
  oneLiner: string;
  description: string;
  audience: string;
  modules: string[];
  highlights: string[];
  stack: string[];
  image?: string;
  logo?: string;
  accent: "emerald" | "sky" | "amber";
}

export const saasProducts: SaasProduct[] = [
  {
    slug: "torqueos",
    order: "01",
    name: "TorqueOS",
    category: "ERP Automotivo",
    status: "Em produção",
    architecture: "Multi-tenant · Monorepo Turborepo",
    oneLiner: "ERP completo para oficinas mecânicas, auto centers e funilarias.",
    description:
      "Sistema operacional para oficinas modernas: une check-in digital de veículos com fotos e assinatura, Ordens de Serviço com apontamento de horas, Portal do Cliente para aprovação no celular, estoque com importação de XML NF-e, financeiro com DRE e emissão fiscal oficial.",
    audience: "Oficinas mecânicas, auto centers, centros automotivos e funilarias.",
    modules: [
      "Ordens de Serviço & Check-in Digital",
      "Portal do Cliente (/portal/[token])",
      "Estoque, Compras & XML NF-e",
      "Financeiro, DRE & Comissões",
      "Emissão Fiscal (NF-e, NFC-e, NFS-e)",
      "CRM, Kanban & WhatsApp (Evolution API)",
    ],
    highlights: [
      "Fluxo completo de OS com apontamento de horas por mecânico e cálculo de preço instalado.",
      "Cliente aprova ou recusa itens do orçamento via link público no celular, sem login.",
      "Importação assíncrona de XML de NF-e em fila BullMQ com conciliação de SKU e parcelas a pagar.",
      "Módulo fiscal com certificado digital A1 (.pfx), Carta de Correção e DANFE.",
      "Backups noturnos em streaming GZIP (< 35 MB RAM), 2FA via TOTP e conformidade LGPD.",
    ],
    stack: ["Next.js 15", "NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Electron", "Groq"],
    image: "/images/torqueos-preview.jpg",
    accent: "emerald",
  },
  {
    slug: "mesago",
    order: "02",
    name: "MesaGo",
    category: "Gestão para Restaurantes & Gastronomia",
    status: "Em produção",
    architecture: "Multi-tenant & Multi-unidade · PostgreSQL RLS",
    oneLiner: "Cardápio QR, PDV, cozinha KDS e delivery em tempo real para food service.",
    description:
      "Plataforma operacional desenhada para restaurantes, hamburguerias, pizzarias, bares e redes com múltiplas unidades. Isolamento por empresa e filial via Row Level Security, cozinha KDS com alertas por tempo de preparo e disparo automático de status no WhatsApp.",
    audience: "Restaurantes, hamburguerias, pizzarias, bares, cafeterias e dark kitchens.",
    modules: [
      "Cardápio Digital QR Code",
      "PDV Balcão, Mesas & Comandas",
      "KDS Cozinha em Tempo Real",
      "Central de Delivery & Motoboys",
      "Notificações WhatsApp (Evolution API)",
      "Caixa Detalhado & Controle de CMV",
    ],
    highlights: [
      "Isolamento rigoroso por tenant e unidade com Row Level Security (RLS) no Neon PostgreSQL.",
      "Cardápio com categorias promocionais por dia da semana, adicionais e taxa de entrega por bairro.",
      "KDS para monitores de cozinha com alertas visuais por tempo de preparo e avanço em 1 toque.",
      "Fechamento de caixa com conferência separada para Espécie, PIX, Crédito e Débito.",
      "Permissões granulares por perfil (Owner, Gerente, Caixa, Cozinha e Entregador).",
    ],
    stack: ["React 19", "Vite 8", "Tailwind v4", "Express 5", "Neon PostgreSQL", "Redis", "Evolution API", "Stripe"],
    image: "/images/mesago-preview.jpg",
    accent: "emerald",
  },
  {
    slug: "emittee",
    order: "03",
    name: "Emittee",
    category: "Emissão & Diagnóstico Fiscal SEFAZ",
    status: "Beta",
    architecture: "Multi-tenant · Full-Stack Next.js 15",
    oneLiner: "Emissão direta de NF-e 55 e NFC-e 65 na SEFAZ com validação pré-voo e diagnóstico por IA.",
    description:
      "Plataforma fiscal sem intermediários: assina XMLDSig nativamente, comunica via SOAP 1.2 com TLS 1.2 mútuo usando certificado ICP-Brasil A1 e roda validação determinística antes da transmissão para evitar rejeições e bloqueios na SEFAZ.",
    audience: "Empresas e operações que precisam emitir NF-e/NFC-e direto na SEFAZ com controle técnico e diagnóstico ágil.",
    modules: [
      "Transmissão Direta SEFAZ (mTLS A1)",
      "Validação Pré-Voo (Preflight Gate)",
      "Diagnóstico Fiscal IA (Groq + MOC v7.0)",
      "DANFE Oficial & Código Code 128C",
      "Reconciliação NFeConsultaProtocolo4",
      "Exportação XML em Lote (ZIP) & RBAC",
    ],
    highlights: [
      "Assinatura XMLDSig (C14N 1.0 + RSA-SHA1) e criptografia AES-256-GCM para certificados A1.",
      "Preflight Gate bloqueia CPF/CNPJ inválidos por Módulo 11, CFOP inconsistente e NCM incompleto.",
      "Assistente fiscal com Groq (llama-3.3-70b-versatile) e fallback offline de 25+ códigos cStat.",
      "Roteamento dinâmico de Web Services para todas as UFs e autorizadoras (SVRS, SVAN, SP, MG, PR).",
      "Chaves de idempotência estritas e RBAC com 6 papéis (Owner, Admin, Fiscal, Contador, Leitura, Suporte).",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL", "node:crypto", "Groq AI", "JSZip"],
    logo: "/images/emittee-logo.jpg",
    accent: "sky",
  },
  {
    slug: "retail-os",
    order: "04",
    name: "Retail-OS",
    category: "ERP para Varejo & Comércio",
    status: "Em produção",
    architecture: "Multi-tenant · Monorepo Turborepo",
    oneLiner: "PDV de frente de caixa, estoque por lote com algoritmo FEFO, compras e fiscal.",
    description:
      "Plataforma comercial (internamente RetailSyn) para lojas de conveniência, minimercados e redes varejistas. Controla validades automaticamente pelo algoritmo FEFO, integra compras com atualização de custo médio, emite NF-e/NFC-e e gerencia planos via Stripe.",
    audience: "Lojas de conveniência, minimercados, mercearias e redes de varejo com múltiplas filiais.",
    modules: [
      "Frente de Caixa (PDV) & Controle de Turno",
      "Estoque por Lote & Algoritmo FEFO",
      "Compras & Entrada de Mercadorias",
      "Emissão Fiscal (NF-e & NFC-e)",
      "Financeiro & Curva ABC de Produtos",
      "Billing Stripe & Painel Super Admin",
    ],
    highlights: [
      "Algoritmo FEFO (First Expired, First Out) prioriza a saída de lotes com validade mais próxima.",
      "Controle de caixa completo com abertura, suprimento, sangria e múltiplas formas de pagamento.",
      "Planos recorrentes Starter e Pro gerenciados via Stripe Checkout e Customer Portal.",
      "RBAC com 6 perfis (Super Admin, Admin, Gerente, Caixa, Estoquista, Vendedor).",
      "Trilha de auditoria registrando ações críticas, usuário, IP de origem e timestamp.",
    ],
    stack: ["Next.js 14", "NestJS", "Prisma", "PostgreSQL (Neon)", "TanStack Query", "Tailwind CSS", "Stripe"],
    image: "/images/retailos-preview.jpg",
    accent: "amber",
  },
  {
    slug: "barbercrm",
    order: "05",
    name: "BarberCRM",
    category: "CRM & Gestão para Barbearias",
    status: "Em produção",
    architecture: "Single-tenant · Pronto para Licenciamento",
    oneLiner: "Agenda semanal, fidelidade com pontos e gestão financeira para barbeiros e barbearias.",
    description:
      "Sistema web dedicado para operação de barbearias e profissionais autônomos, arquitetado como instância single-tenant pronta para licenciamento mensal. Centraliza agendamentos, clientes VIP, programa de pontos e acompanhamento de inativos.",
    audience: "Barbeiros autônomos e barbearias que buscam sistema dedicado com assinatura simples.",
    modules: [
      "Agenda Semanal por Serviço",
      "CRM de Clientes & Histórico VIP",
      "Fidelização com Pontos & Ranking",
      "Financeiro (Pix, Dinheiro & Cartão)",
      "Estoque Mínimo & Inativos 30 Dias",
    ],
    highlights: [
      "Calendário semanal com ciclo completo de status: agendado, confirmado, concluído e cancelado.",
      "Controle automático de clientes inativos há mais de 30 dias para ações de retorno.",
      "Programa de fidelidade com pontuação por visita, metas e ranking de clientes.",
      "Relatórios objetivos de faturamento por período e serviços mais realizados.",
      "Assinatura recorrente integrada ao Stripe Checkout e Customer Portal.",
    ],
    stack: ["Next.js 14", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "React Query", "Stripe", "Docker"],
    image: "/images/barbercrm-preview.jpg",
    accent: "emerald",
  },
  {
    slug: "syndent",
    order: "06",
    name: "SynDent",
    category: "SaaS para Clínicas Odontológicas",
    status: "Piloto",
    architecture: "Multi-tenant · Clean Architecture & DDD",
    oneLiner: "Agenda, odontograma, prontuário e financeiro odontológico em arquitetura isolada.",
    description:
      "Sistema para clínicas odontológicas construído em Clean Architecture com bounded contexts DDD. Atualmente em piloto controlado com até 5 clínicas, oferece prontuário, odontograma, gestão de pacientes e armazenamento seguro de documentos em S3.",
    audience: "Clínicas e consultórios odontológicos em busca de operação estruturada e segura.",
    modules: [
      "Agenda Clínica",
      "Odontograma Interativo",
      "Prontuário & Documentos (S3/MinIO)",
      "Gestão de Pacientes",
      "Financeiro & Estoque Clínico",
      "Notificações em Fila (BullMQ)",
    ],
    highlights: [
      "Isolamento multi-tenant rigoroso por tenantId em todas as camadas da API Fastify + Zod.",
      "Armazenamento dedicado de anexos, exames e documentos clínicos via MinIO compatível com S3.",
      "Autenticação JWT com Refresh Token em cookie HTTPOnly e workers assíncronos em BullMQ.",
      "Observabilidade pronta para produção com OpenTelemetry, Prometheus e Grafana.",
      "Piloto ativo com limite controlado (MAX_TENANTS=5) para validação direta com clínicas reais.",
    ],
    stack: ["Next.js 15", "React 19", "Fastify", "Zod", "Prisma", "PostgreSQL 16", "BullMQ", "Redis", "MinIO"],
    logo: "/images/syndent-logo.png",
    accent: "sky",
  },
];

export function getProductBySlug(slug: string): SaasProduct | undefined {
  return saasProducts.find((p) => p.slug === slug);
}
