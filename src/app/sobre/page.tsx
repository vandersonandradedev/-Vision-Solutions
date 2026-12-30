import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { principles } from "@/data/principles";
import { contact } from "@/data/contact";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Vision Solutions: engenharia de software sob encomenda sediada em São Luís, MA, com foco em sistemas operacionais reais.",
};

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Engenharia direta com quem conhece a operação."
        description="A Vision Solutions desenvolve software sob medida e sistemas verticais próprios a partir de São Luís, Maranhão, para empresas em todo o Brasil."
        backHref="/"
      />

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-editorial space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-[#111114]">
                Por que construímos sistemas do zero
              </h2>
              <p className="text-[14px] font-medium text-[#274060]">
                Base operacional: {contact.location}
              </p>
            </div>
            <div className="space-y-4 text-[15.5px] leading-relaxed text-[#52525B] lg:col-span-7">
              <p>
                Empresas crescem criando rotinas próprias — seja no check-in de uma oficina, no controle de validade por lote no varejo, na transmissão direta para SEFAZ ou na gestão clínica odontológica. Quando crescem, ferramentas genéricas passam a cobrar caro por cada adaptação e multiplicam planilhas paralelas.
              </p>
              <p>
                Nosso trabalho é transformar essas rotinas em software proprietário, rápido e auditável. Além de construir projetos sob encomenda, mantemos seis plataformas verticais próprias que colocam nossa engenharia à prova diariamente.
              </p>
            </div>
          </div>

          <div className="border-t border-[#111114]/[0.11] pt-14 space-y-8">
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-[#111114]">
              Princípios de trabalho
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {principles.map((item) => (
                <div key={item.title} className="surface-card rounded-2xl p-6 sm:p-8 space-y-2.5">
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#111114]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#52525B]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contato" className="group btn-pill-primary px-6 py-3">
              <span>Iniciar conversa técnica</span>
              <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
            </Link>
            <Link href="/produtos" className="btn-pill-secondary px-5 py-3">
              Conhecer sistemas próprios
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
