export interface CoreSolution {
  code: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const coreSolutions: CoreSolution[] = [
  {
    code: "01",
    title: "ERPs & Backoffices Sob Medida",
    description:
      "Sistemas de gestão construídos a partir da regra real da sua empresa quando planilhas e ERPs genéricos viram gargalo.",
    deliverables: [
      "Ordens de serviço, check-in e pátio",
      "Controle de estoque, lotes e compras",
      "Financeiro, DRE e fechamento de caixa",
      "RBAC granular e trilha de auditoria",
    ],
  },
  {
    code: "02",
    title: "Plataformas SaaS Multi-Tenant",
    description:
      "Produtos digitais projetados desde o schema do banco para operar com múltiplos clientes, planos e isolamento real de dados.",
    deliverables: [
      "Isolamento por tenantId ou RLS no PostgreSQL",
      "Billing recorrente e portais Stripe",
      "Onboarding e controle de licenças",
      "Painel administrativo e telemetria",
    ],
  },
  {
    code: "03",
    title: "Integrações Fiscais & WhatsApp",
    description:
      "Conexão direta com SEFAZ, gateways de pagamento e mensageria sem depender de camadas frágeis de terceiros.",
    deliverables: [
      "NF-e (55) e NFC-e (65) com certificado A1",
      "Assinatura XMLDSig e geração de DANFE",
      "Evolution API para disparos e webhooks",
      "Gateways Stripe e conciliação automática",
    ],
  },
  {
    code: "04",
    title: "Filas, Workers & Automação",
    description:
      "Processamento assíncrono resiliente para importações pesadas, backups e notificações sem travar quem opera a tela.",
    deliverables: [
      "Filas distribuídas com BullMQ e Redis",
      "Importação de XML em background",
      "Retries exponenciais e Dead Letter Queues",
      "Clientes desktop Electron para balcão",
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico da Operação",
    summary: "Regra real antes de tela.",
    description:
      "Mapeamos gargalos, fluxos financeiros, exceções de campo e planilhas paralelas diretamente com quem opera.",
  },
  {
    number: "02",
    title: "Arquitetura & Modelagem",
    summary: "Dados e contratos definidos.",
    description:
      "Desenhamos o schema relacional, isolamento multi-tenant, permissões e integrações antes de escrever código de produção.",
  },
  {
    number: "03",
    title: "Desenvolvimento Incremental",
    summary: "Entregas testáveis por módulo.",
    description:
      "Construção contínua em TypeScript estrito, com ambiente de homologação validado passo a passo na operação.",
  },
  {
    number: "04",
    title: "Produção & Evolução Contínua",
    summary: "Operação acompanhada no dia a dia.",
    description:
      "Deploy monitorado, backups automatizados e evolução direta com os engenheiros que conhecem a base do sistema.",
  },
];
