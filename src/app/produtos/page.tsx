import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ProductsCatalog } from "@/components/products/products-catalog";

export const metadata: Metadata = {
  title: "Sistemas Próprios",
  description:
    "Conheça os seis sistemas verticais projetados e mantidos pela Vision Solutions: TorqueOS, MesaGo, Emittee, Retail-OS, BarberCRM e SynDent.",
};

export default function ProdutosPage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Sistemas verticais próprios"
        description="Seis plataformas construídas do zero pela nossa engenharia. Elas comprovam nosso padrão técnico e servem de referência para projetos sob encomenda."
        backHref="/"
      />

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-editorial">
          <ProductsCatalog />
        </div>
      </section>
    </div>
  );
}
