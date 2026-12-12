export interface TechLayer {
  index: string;
  layer: string;
  role: string;
  technologies: string[];
  detail: string;
}

export const techLayers: TechLayer[] = [
  {
    index: "01",
    layer: "Interface & Clientes",
    role: "Apresentação",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Electron"],
    detail:
      "Aplicações web SSR/SPA responsivas e clientes desktop Electron para uso contínuo em balcões e frentes de caixa.",
  },
  {
    index: "02",
    layer: "API & Regras de Negócio",
    role: "Servidor",
    technologies: ["NestJS", "Fastify", "Express 5", "Zod", "JWT HTTPOnly"],
    detail:
      "Serviços modulares com validação estrita de contratos, controle de acesso por perfil (RBAC) e chaves de idempotência.",
  },
  {
    index: "03",
    layer: "Persistência & Multi-Tenancy",
    role: "Dados",
    technologies: ["PostgreSQL 16", "Neon", "Prisma ORM", "Row Level Security"],
    detail:
      "Esquemas relacionais versionados com isolamento lógico rigoroso por empresa, unidade ou cartório.",
  },
  {
    index: "04",
    layer: "Filas, Cache & Assíncrono",
    role: "Workers",
    technologies: ["Redis", "BullMQ", "Backoff Exponencial", "Cron Schedulers"],
    detail:
      "Processamento paralelo de XML fiscal, disparos de WhatsApp, conciliações e backups GZIP fora da requisição HTTP.",
  },
  {
    index: "05",
    layer: "Segurança, Fiscal & Infra",
    role: "Operação",
    technologies: ["mTLS A1", "AES-256-GCM", "Docker", "MinIO S3", "OpenTelemetry"],
    detail:
      "Assinatura digital XMLDSig nativa em Node, armazenamento S3 compatível, observabilidade e esteiras CI/CD.",
  },
];
