export interface SaasProduct {
  slug: string;
  name: string;
  category: string;
  architecture: string;
  oneLiner: string;
  description: string;
  audience: string;
  modules: string[];
  highlights: string[];
  stack: string[];
  image?: string;
  logo?: string;
}

export const saasProducts: SaasProduct[] = [
  {
    slug: "torqueos",
    name: "TorqueOS",
    category: "ERP Automotivo",
    architecture: "Multi-tenant em monorepo Turborepo",
    oneLiner: "ERP completo para oficinas mecânicas, auto centers e funilarias.",
    description:
      "Sistema operacional para oficinas modernas: une check-in digital de veículos com fotos e assinatura, Ordens de Serviço com apontamento de horas, portal para o cliente aprovar orçamentos no navegador do celular, estoque com importação de XML NF-e, financeiro com DRE e emissão fiscal.",
    audience: "Oficinas mecânicas, auto centers, centros automotivos e funilarias.",
    modules: [
      "Ordens de Serviço e Check-in Digital",
      "Portal de Aprovação do Cliente",
      "Estoque, Compras e XML NF-e",
      "Financeiro, DRE e Comissões",
      "Emissão Fiscal (NF-e, NFC-e, NFS-e)",
      "CRM, Funil Kanban e WhatsApp",
    ],
    highlights: [
      "Fluxo completo de OS com apontamento de horas por mecânico e cálculo de preço instalado.",
      "Cliente aprova ou recusa itens do orçamento via link direto no celular, sem criar conta.",
      "Importação em fila de XML NF-e com conciliação de SKU e lançamento no contas a pagar.",
      "Módulo fiscal integrado com certificado digital A1 (.pfx), Carta de Correção e DANFE.",
      "Backups noturnos compactados em streaming GZIP, autenticação 2FA e adequação à LGPD.",
    ],
    stack: ["Next.js 15", "NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Electron", "Groq"],
    image: "/images/torqueos-preview.jpg",
  },
  {
    slug: "mesago",
    name: "MesaGo",
    category: "Gestão para Restaurantes e Gastronomia",
    architecture: "Multi-tenant e multi-unidade com RLS",
    oneLiner: "Cardápio QR, frente de caixa, cozinha KDS e entregas para food service.",
    description:
      "Plataforma operacional desenhada para restaurantes, hamburguerias, pizzarias, bares e redes com múltiplas unidades. Separa dados por empresa e filial no PostgreSQL, coordena a cozinha KDS com alertas por tempo de preparo e envia atualizações automáticas no WhatsApp.",
    audience: "Restaurantes, hamburguerias, pizzarias, bares, cafeterias e dark kitchens.",
    modules: [
      "Cardápio Digital com QR Code",
      "PDV Balcão, Mesas e Comandas",
      "Cozinha KDS em Tempo Real",
      "Central de Entregas e Motoboys",
      "Notificações via WhatsApp",
      "Caixa Detalhado e Controle de CMV",
    ],
    highlights: [
      "Isolamento por empresa e filial garantido com Row Level Security (RLS) no Neon PostgreSQL.",
      "Cardápio com categorias promocionais por dia da semana, adicionais e taxa por bairro.",
      "Painel KDS para monitores de cozinha com alertas visuais de tempo e avanço em um toque.",
      "Fechamento de caixa com conferência separada para Espécie, PIX, Crédito e Débito.",
      "Permissões granulares por função: Dono, Gerente, Caixa, Cozinha e Entregador.",
    ],
    stack: [
      "React 19",
      "Vite 8",
      "Tailwind v4",
      "Express 5",
      "Neon PostgreSQL",
      "Redis",
      "Evolution API",
      "Stripe",
    ],
    image: "/images/mesago-preview.jpg",
  },
  {
    slug: "emittee",
    name: "Emittee",
    category: "Emissão e Diagnóstico Fiscal SEFAZ",
    architecture: "Multi-tenant em Next.js 15",
    oneLiner: "Emissão direta de NF-e 55 e NFC-e 65 na SEFAZ com validação pré-voo e diagnóstico.",
    description:
      "Plataforma fiscal sem intermediários: assina XMLDSig nativamente, comunica via SOAP 1.2 com TLS 1.2 mútuo usando certificado ICP-Brasil A1 e executa validação determinística antes do envio para evitar rejeições na SEFAZ.",
    audience:
      "Empresas e operações que precisam emitir NF-e e NFC-e direto na SEFAZ com controle técnico.",
    modules: [
      "Transmissão Direta SEFAZ (mTLS A1)",
      "Validação Pré-Voo (Preflight Gate)",
      "Diagnóstico Fiscal com IA e MOC",
      "DANFE e Código de Barras 128C",
      "Reconciliação NFeConsultaProtocolo4",
      "Exportação XML em Lote (ZIP) e RBAC",
    ],
    highlights: [
      "Assinatura XMLDSig (C14N 1.0 e RSA-SHA1) e criptografia AES-256-GCM para certificados A1.",
      "Validador pré-voo bloqueia CPF/CNPJ inválidos, CFOP incompatível e NCM incompleto antes do envio.",
      "Diagnóstico de rejeições com llama-3.3-70b e catálogo local com mais de 25 códigos cStat.",
      "Roteamento dinâmico de Web Services para todas as UFs e autorizadoras (SVRS, SVAN, SP, MG, PR).",
      "Chaves de idempotência e controle de acesso em 6 perfis: Owner, Admin, Fiscal, Contador, Leitura e Suporte.",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL", "node:crypto", "Groq AI", "JSZip"],
    logo: "/images/emittee-logo.jpg",
  },
  {
    slug: "retail-os",
    name: "Retail-OS",
    category: "ERP para Varejo e Comércio",
    architecture: "Multi-tenant em monorepo Turborepo",
    oneLiner: "Frente de caixa ágil, controle de estoque por lote e validade (FEFO), compras e fiscal.",
    description:
      "Plataforma comercial (internamente RetailSyn) para lojas de conveniência, minimercados e redes varejistas. Controla validades pelo algoritmo FEFO, atualiza custo médio nas compras, emite NF-e/NFC-e e gerencia assinaturas via Stripe.",
    audience: "Lojas de conveniência, minimercados, mercearias e redes de varejo com múltiplas filiais.",
    modules: [
      "Frente de Caixa (PDV) e Turnos",
      "Estoque por Lote e Validade (FEFO)",
      "Compras e Entrada de Mercadorias",
      "Emissão Fiscal (NF-e e NFC-e)",
      "Financeiro e Curva ABC",
      "Assinaturas Stripe e Painel Admin",
    ],
    highlights: [
      "Algoritmo FEFO (First Expired, First Out) prioriza a baixa de lotes com vencimento mais próximo.",
      "Controle de caixa completo com abertura, suprimento, sangria e múltiplas formas de pagamento.",
      "Histórico de documentos fiscais autorizados, rejeitados ou cancelados por loja.",
      "Planos recorrentes Starter e Pro gerenciados via Stripe Checkout e Customer Portal.",
      "Controle de acesso em 6 perfis (Super Admin, Admin, Gerente, Caixa, Estoquista, Vendedor) e auditoria por IP.",
    ],
    stack: [
      "Next.js 14",
      "NestJS",
      "Prisma",
      "PostgreSQL (Neon)",
      "TanStack Query",
      "Tailwind CSS",
      "Stripe",
    ],
    image: "/images/retailos-preview.jpg",
  },
  {
    slug: "barbercrm",
    name: "BarberCRM",
    category: "CRM e Gestão para Barbearias",
    architecture: "Single-tenant por instância licenciável",
    oneLiner: "Agenda semanal, fidelidade com pontos e gestão financeira para barbeiros e barbearias.",
    description:
      "Sistema web dedicado para operação de barbearias e profissionais autônomos, estruturado em instância individual pronta para licenciamento mensal. Centraliza agendamentos, clientes VIP, programa de pontos e acompanhamento de retorno.",
    audience: "Barbeiros autônomos e barbearias que buscam sistema dedicado com assinatura simples.",
    modules: [
      "Agenda Semanal por Serviço",
      "CRM de Clientes e Perfil VIP",
      "Fidelização com Pontos e Ranking",
      "Financeiro (Pix, Dinheiro e Cartão)",
      "Estoque Mínimo e Lista de Retorno",
    ],
    highlights: [
      "Calendário semanal com ciclo completo de atendimento: agendado, confirmado, concluído e cancelado.",
      "Listagem automática de clientes sem visita há mais de 30 dias para ações de retorno.",
      "Programa de fidelidade com pontuação por visita, metas e ranking de clientes.",
      "Relatórios de faturamento por período e serviços mais realizados.",
      "Assinatura e cobrança recorrente integradas ao Stripe Checkout e Customer Portal.",
    ],
    stack: ["Next.js 14", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "React Query", "Stripe", "Docker"],
    image: "/images/barbercrm-preview.jpg",
  },
  {
    slug: "syndent",
    name: "SynDent",
    category: "SaaS para Clínicas Odontológicas",
    architecture: "Multi-tenant em Clean Architecture e DDD",
    oneLiner: "Agenda, odontograma, prontuário e financeiro odontológico em arquitetura isolada.",
    description:
      "Sistema para clínicas odontológicas desenvolvido em Clean Architecture com contextos DDD. Reúne agenda clínica, odontograma, prontuário, gestão de pacientes e armazenamento seguro de documentos e radiografias em S3.",
    audience: "Clínicas e consultórios odontológicos que buscam operação clínica e financeira organizada.",
    modules: [
      "Agenda Clínica",
      "Odontograma Interativo",
      "Prontuário e Documentos (S3)",
      "Gestão de Pacientes",
      "Financeiro e Estoque Clínico",
      "Notificações em Fila (BullMQ)",
    ],
    highlights: [
      "Isolamento por clínica (tenantId) aplicado em todas as rotas da API Fastify validada com Zod.",
      "Armazenamento dedicado de anexos, exames e documentos clínicos via MinIO compatível com S3.",
      "Autenticação JWT com Refresh Token em cookie HTTPOnly e workers assíncronos em BullMQ.",
      "Telemetria estruturada com OpenTelemetry, Prometheus e painéis no Grafana.",
      "Implantação acompanhada junto a clínicas parceiras para validação de fluxos reais.",
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "Fastify",
      "Zod",
      "Prisma",
      "PostgreSQL 16",
      "BullMQ",
      "Redis",
      "MinIO",
    ],
    logo: "/images/syndent-logo.png",
  },
];

export function getProductBySlug(slug: string): SaasProduct | undefined {
  return saasProducts.find((p) => p.slug === slug);
}
