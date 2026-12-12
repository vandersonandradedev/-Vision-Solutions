import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos e condições gerais de uso, licenciamento e operação das soluções Vision Solutions.",
};

const TERMS_ITEMS = [
  {
    title: "1. Objeto e escopo",
    body: "Estes termos regulam o acesso a este portal institucional, às páginas técnicas dos produtos e às demonstrações disponibilizadas pela Vision Solutions.",
  },
  {
    title: "2. Propriedade intelectual",
    body: "O código-fonte, arquitetura, marca e identidade visual dos produtos proprietários (TorqueOS, MesaGo, Emittee, Retail-OS, BarberCRM e SynDent) pertencem à Vision Solutions. O cliente adquire licença de uso conforme contrato ou assinatura vigente.",
  },
  {
    title: "3. Ambientes de demonstração",
    body: "Ambientes de avaliação destinam-se apenas a testes funcionais. Dados reais sensíveis ou sigilosos de terceiros não devem ser inseridos em sandboxes de teste.",
  },
  {
    title: "4. Disponibilidade e contratos específicos",
    body: "Metas de SLA, janelas de manutenção, backups e suporte operacional são definidos nos contratos de licenciamento ou prestação de serviço sob medida de cada cliente.",
  },
];

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        section="Governança e Licenciamento"
        title="Termos de Uso"
        description="Condições gerais aplicáveis ao portal institucional e ao licenciamento de produtos desenvolvidos pela Vision Solutions."
      />

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-8">
          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 sm:p-6 text-[14px] text-[#A1A1AA] leading-relaxed">
            <strong className="text-[#EDEDEF] font-medium">Prevalência contratual:</strong> para clientes com contratos corporativos sob medida ou licenças comerciais vigentes, prevalecem as cláusulas do respectivo contrato particular.
          </div>

          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08] border-b">
            {TERMS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8"
              >
                <h2 className="lg:col-span-5 text-[17px] font-medium text-[#EDEDEF]">
                  {item.title}
                </h2>
                <p className="lg:col-span-7 text-[14.5px] text-[#A1A1AA] leading-relaxed">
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
