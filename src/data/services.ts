export interface CoreSolution {
  title: string;
  description: string;
  deliverables: string[];
}

export const coreSolutions: CoreSolution[] = [
  {
    title: "ERPs e Backoffices Sob Medida",
    description:
      "Sistemas de gestão construídos a partir da regra real da sua empresa quando planilhas e ERPs genéricos viram gargalo.",
    deliverables: [
      "Ordens de serviço, check-in e pátio",
      "Controle de estoque, lotes e compras",
      "Financeiro, DRE e fechamento de caixa",
      "Controle de permissões e auditoria",
    ],
  },
  {
    title: "Plataformas SaaS Multi-Tenant",
    description:
      "Produtos digitais projetados desde o schema do banco para atender múltiplos clientes com planos e separação real de dados.",
    deliverables: [
      "Isolamento por tenantId ou RLS no PostgreSQL",
      "Assinaturas recorrentes e portais Stripe",
      "Fluxos de cadastro e gestão de licenças",
      "Painel administrativo e telemetria",
    ],
  },
  {
    title: "Integrações Fiscais e WhatsApp",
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
    title: "Filas, Workers e Automação",
    description:
      "Processamento em segundo plano para importações pesadas, backups e notificações sem travar quem opera a tela.",
    deliverables: [
      "Filas distribuídas com BullMQ e Redis",
      "Importação de XML em background",
      "Reprocessamento automático com backoff",
      "Aplicativos desktop Electron para balcão",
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
    number: "1",
    title: "Diagnóstico da Operação",
    summary: "Regra real antes de desenhar telas.",
    description:
      "Mapeamos gargalos, fluxos financeiros, exceções de campo e planilhas paralelas diretamente com quem opera.",
  },
  {
    number: "2",
    title: "Arquitetura e Modelagem",
    summary: "Dados e contratos definidos.",
    description:
      "Desenhamos o schema relacional, isolamento de dados, permissões e integrações antes de escrever código final.",
  },
  {
    number: "3",
    title: "Desenvolvimento Incremental",
    summary: "Entregas testáveis por módulo.",
    description:
      "Construção contínua em TypeScript estrito, com homologação validada etapa por etapa na rotina da empresa.",
  },
  {
    number: "4",
    title: "Implantação e Acompanhamento",
    summary: "Evolução junto com o negócio.",
    description:
      "Publicação monitorada, backups automatizados e evolução direta com os engenheiros que conhecem o sistema.",
  },
];
