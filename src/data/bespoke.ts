export interface BespokePillar {
  title: string;
  description: string;
  detail: string;
}

export interface FloatingModuleSpec {
  id: string;
  name: string;
  layer: string;
  description: string;
}

export interface ArchitectureGuarantee {
  title: string;
  description: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  description: string;
}

export const bespokePillars: BespokePillar[] = [
  {
    title: "Sistemas internos e ERPs proprietários",
    description:
      "Desenhados em volta da regra real de oficinas, clínicas, varejo e operações que já superaram planilhas paralelas e softwares de prateleira.",
    detail: "Fluxos sob medida sem taxa por módulo extra",
  },
  {
    title: "Integrações fiscais e financeiras nativas",
    description:
      "Comunicação direta com web services da SEFAZ usando certificado A1, assinatura XMLDSig, reconciliação de pagamentos e cobrança recorrente.",
    detail: "Menos intermediários e rastreio por protocolo",
  },
  {
    title: "Operação web, balcão e aplicativo desktop",
    description:
      "Interfaces rápidas para navegador, terminais de PDV, painéis de cozinha em tempo real e clientes desktop em Electron quando o balcão exige estabilidade.",
    detail: "Mesma base tipada do banco à tela",
  },
];

export const floatingModuleSpecs: FloatingModuleSpec[] = [
  {
    id: "database",
    name: "Dados isolados com RLS",
    layer: "Persistência",
    description: "PostgreSQL relacional com chaves de organização e travas em nível de linha.",
  },
  {
    id: "api",
    name: "APIs e webhooks tipados",
    layer: "Contrato",
    description: "Rotas validadas por schema, autenticação por sessão segura e RBAC granular.",
  },
  {
    id: "fiscal",
    name: "Motor fiscal SEFAZ A1",
    layer: "Tributário",
    description: "Assinatura digital XMLDSig, bloqueio pré-envio e retorno oficial cStat.",
  },
  {
    id: "interface",
    name: "Interface operacional",
    layer: "Operação",
    description: "Telas enxutas focadas em velocidade de balcão, aprovação móvel e clareza.",
  },
  {
    id: "queues",
    name: "Filas assíncronas e backup",
    layer: "Resiliência",
    description: "Workers Redis e BullMQ para importação XML, mensagens e rotinas noturnas.",
  },
  {
    id: "infra",
    name: "Containers e observabilidade",
    layer: "Infraestrutura",
    description: "Empacotamento Docker, armazenamento S3 e métricas em tempo real.",
  },
];

export const architectureGuarantees: ArchitectureGuarantee[] = [
  {
    title: "Isolamento real de dados",
    description:
      "Separamos empresas e filiais com chaves de organização e Row Level Security no PostgreSQL para evitar qualquer mistura entre ambientes.",
  },
  {
    title: "Código seu, sem dependência de terceiros",
    description:
      "Entregamos repositório limpo em TypeScript estrito, documentação clara e autonomia operacional para a equipe crescer sem caixa-preta.",
  },
  {
    title: "Integrações fiscais e financeiras nativas",
    description:
      "NF-e 55, NFC-e 65, XMLDSig com certificado A1, gateways Stripe e mensageria WhatsApp integrados diretamente no núcleo da aplicação.",
  },
  {
    title: "Operação estável sob carga",
    description:
      "Importações pesadas, webhooks e reconciliações rodam em filas assíncronas com retentativa automática sem congelar quem atende o cliente.",
  },
];

export const processStages: ProcessStage[] = [
  {
    step: "1",
    title: "Imersão na operação",
    summary: "Entender o processo real antes de projetar telas.",
    description:
      "Mapeamos exceções de atendimento, gargalos financeiros, regras fiscais e planilhas críticas direto com quem toca o negócio.",
  },
  {
    step: "2",
    title: "Arquitetura e protótipo funcional",
    summary: "Modelo relacional e fluxos navegáveis definidos.",
    description:
      "Estruturamos tabelas, permissões, integrações externas e protótipo interativo antes do desenvolvimento dos módulos finais.",
  },
  {
    step: "3",
    title: "Desenvolvimento em entregas reais",
    summary: "Ciclos quinzenais testáveis em ambiente de homologação.",
    description:
      "Cada entrega entra em ambiente validado para a equipe testar cenários reais de balcão, aprovação e fechamento.",
  },
  {
    step: "4",
    title: "Implantação e evolução contínua",
    summary: "Subida assistida com acompanhamento direto de engenharia.",
    description:
      "Migração inicial, backups compactados e evolução contínua conversando diretamente com os engenheiros responsáveis pelo código.",
  },
];
