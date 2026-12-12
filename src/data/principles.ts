export interface Principle {
  code: string;
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    code: "01",
    title: "Software parte da operação real",
    description:
      "Modelamos o sistema em volta de como a oficina, loja, clínica ou restaurante realmente funciona — não o contrário.",
  },
  {
    code: "02",
    title: "TypeScript estrito ponta a ponta",
    description:
      "Do schema relacional ao componente de tela, contratos tipados evitam regressões silenciosas em produção.",
  },
  {
    code: "03",
    title: "Isolamento de dados verificável",
    description:
      "Multi-tenancy com travas na camada de query, RLS no banco e testes automatizados contra vazamento entre clientes.",
  },
  {
    code: "04",
    title: "Contato direto com quem constrói",
    description:
      "Sem camadas comerciais nem suporte genérico: quem analisa o problema é quem escreve e mantém o código.",
  },
];
