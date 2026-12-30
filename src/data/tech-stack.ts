export interface TechLayer {
  layer: string;
  role: string;
  technologies: string[];
  detail: string;
}

export const techLayers: TechLayer[] = [
  {
    layer: "Interface e Clientes",
    role: "Apresentação",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Electron"],
    detail:
      "Aplicações web rápidas e clientes desktop Electron para uso contínuo em balcões, oficinas e frentes de caixa.",
  },
  {
    layer: "API e Regras de Negócio",
    role: "Servidor",
    technologies: ["NestJS", "Fastify", "Express 5", "Zod", "JWT HTTPOnly"],
    detail:
      "Serviços modulares com validação estrita de contratos, controle de acesso por perfil (RBAC) e chaves de idempotência.",
  },
  {
    layer: "Persistência e Multi-Tenancy",
    role: "Dados",
    technologies: ["PostgreSQL 16", "Neon", "Prisma ORM", "Row Level Security"],
    detail:
      "Esquemas relacionais versionados com isolamento lógico rigoroso por empresa ou unidade.",
  },
  {
    layer: "Filas, Cache e Assíncrono",
    role: "Workers",
    technologies: ["Redis", "BullMQ", "Backoff Exponencial", "Cron Schedulers"],
    detail:
      "Processamento em background de XML fiscal, disparos de WhatsApp, conciliações e backups compactados fora da requisição HTTP.",
  },
  {
    layer: "Segurança, Fiscal e Infra",
    role: "Operação",
    technologies: ["mTLS A1", "AES-256-GCM", "Docker", "MinIO S3", "OpenTelemetry"],
    detail:
      "Assinatura digital XMLDSig nativa em Node, armazenamento S3 compatível, observabilidade e esteiras CI/CD.",
  },
];
