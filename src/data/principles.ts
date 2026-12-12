export interface Principle {
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    title: "Software parte da operação real",
    description:
      "Modelamos o sistema em volta de como a oficina, loja, clínica ou restaurante realmente funciona — não o contrário.",
  },
  {
    title: "Tipagem estrita do banco à tela",
    description:
      "Do schema relacional ao componente de interface, contratos tipados evitam falhas silenciosas quando o sistema vai ao ar.",
  },
  {
    title: "Isolamento de dados verificável",
    description:
      "Multi-tenancy com travas na camada de query, RLS no banco e testes automatizados contra vazamento entre clientes.",
  },
  {
    title: "Contato direto com quem constrói",
    description:
      "Sem camadas comerciais nem suporte genérico: quem analisa o problema é quem escreve e mantém o código.",
  },
];
