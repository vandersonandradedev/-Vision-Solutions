export interface Principle {
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    title: "Software parte da operação real",
    description:
      "Modelamos o sistema em volta de como a oficina, loja, clínica ou restaurante realmente trabalha — nunca obrigando a empresa a se dobrar ao software.",
  },
  {
    title: "Tipagem estrita do banco à tela",
    description:
      "Do schema relacional ao componente de interface, contratos tipados em TypeScript evitam falhas silenciosas quando o sistema entra em operação.",
  },
  {
    title: "Isolamento de dados verificável",
    description:
      "Multi-tenancy com travas na camada de consulta, Row Level Security no PostgreSQL e testes automatizados contra mistura de registros.",
  },
  {
    title: "Contato direto com quem constrói",
    description:
      "Sem camadas comerciais intermediárias: quem analisa o gargalo operacional é quem projeta, escreve e evolui o código.",
  },
];
