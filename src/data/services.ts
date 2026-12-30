export interface CustomServiceFront {
  title: string;
  description: string;
  deliverables: string[];
}

export const customServiceFronts: CustomServiceFront[] = [
  {
    title: "Software sob encomenda ponta a ponta",
    description:
      "Do diagnóstico da operação à entrega do código-fonte proprietário: sistemas desenhados especificamente para fluxos que nenhum software genérico resolve sem gambiarra.",
    deliverables: [
      "Levantamento com equipe de campo, caixa e gestão",
      "Schema relacional e protótipo navegável aprovados antes da codificação",
      "Web responsiva, PDV e cliente desktop Electron quando necessário",
      "Repositório em TypeScript estrito pertencente à sua empresa",
    ],
  },
  {
    title: "Sistemas internos e modernização de legados",
    description:
      "Substituição segura de planilhas críticas, sistemas desktop antigos e rotinas desconectadas sem interromper o atendimento diário da empresa.",
    deliverables: [
      "Migração estruturada e higienização da base histórica",
      "Controle de permissões por perfil (RBAC) e trilha de auditoria",
      "Painéis operacionais rápidos e exportação estruturada",
      "Transição paralela validada antes do desligamento do legado",
    ],
  },
  {
    title: "Motores fiscais e integrações críticas",
    description:
      "Conexão direta com SEFAZ, bancos, meios de pagamento e APIs externas sem depender de conectores frágeis ou taxas por documento.",
    deliverables: [
      "Transmissão NF-e 55 e NFC-e 65 via mTLS com certificado A1",
      "Assinatura XMLDSig nativa e criptografia AES-256-GCM",
      "Cobrança recorrente e split de pagamento via Stripe",
      "Webhooks e notificações transacionais com fila BullMQ",
    ],
  },
  {
    title: "Evolução contínua dedicada",
    description:
      "Acompanhamento técnico recorrente diretamente com os engenheiros que arquitetaram o sistema, mantendo entregas previsíveis conforme a operação cresce.",
    deliverables: [
      "Ciclos contínuos de novos módulos e melhorias de fluxo",
      "Backups automatizados e monitoramento de infraestrutura",
      "Refinamento de performance em consultas e filas assíncronas",
      "Suporte técnico sem fila de triagem genérica",
    ],
  },
];
