import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos e condições gerais de uso, licenciamento e operação das soluções Vision Solutions.",
};

const TERMS_ITEMS = [
  {
    title: "Objeto e escopo",
    body: "Estes termos regulam o acesso a este portal institucional, às páginas técnicas dos sistemas e às demonstrações disponibilizadas pela Vision Solutions.",
  },
  {
    title: "Propriedade intelectual",
    body: "O código-fonte, arquitetura e identidade dos sistemas proprietários (TorqueOS, MesaGo, Emittee, Retail-OS, BarberCRM e SynDent) pertencem à Vision Solutions. Projetos sob encomenda obedecem à cessão de código estabelecida em contrato particular.",
  },
  {
    title: "Ambientes de demonstração",
    body: "Ambientes de avaliação destinam-se apenas a testes funcionais. Dados reais sensíveis ou sigilosos de terceiros não devem ser inseridos em sandboxes de teste.",
  },
  {
    title: "Disponibilidade e contratos específicos",
    body: "Metas de SLA, janelas de manutenção, backups e suporte operacional são definidos nos contratos de licenciamento ou prestação de serviço sob medida de cada cliente.",
  },
];

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Termos de Uso"
        description="Condições gerais aplicáveis ao portal institucional e ao licenciamento de soluções desenvolvidas pela Vision Solutions."
        backHref="/"
      />

      <section className="px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-editorial space-y-8">
          <div className="surface-card rounded-2xl p-5 sm:p-6 text-[14.5px] text-[#52525B] leading-relaxed">
            <strong className="font-semibold text-[#111114]">Prevalência contratual:</strong> para clientes com contratos sob medida ou licenças comerciais vigentes, prevalecem as cláusulas do respectivo contrato particular.
          </div>

          <div className="divide-y divide-[#111114]/[0.11] border-t border-b border-[#111114]/[0.11]">
            {TERMS_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-3 py-6 sm:py-8 lg:grid-cols-12 lg:gap-8"
              >
                <h2 className="font-display text-[18px] font-semibold text-[#111114] lg:col-span-5">
                  {idx + 1}. {item.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-[#52525B] lg:col-span-7">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
