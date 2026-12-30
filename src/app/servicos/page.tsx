import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { customServiceFronts } from "@/data/services";
import { processStages } from "@/data/bespoke";

export const metadata: Metadata = {
  title: "Serviços Sob Medida",
  description:
    "Desenvolvimento de software sob encomenda, modernização de sistemas internos, motores fiscais SEFAZ e evolução técnica contínua.",
};

export default function ServicosPage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Software sob encomenda em volta da regra real do negócio."
        description="Projetamos sistemas internos, ERPs exclusivos, integrações fiscais diretas e aplicações de balcão quando soluções genéricas deixam de acompanhar sua operação."
        backHref="/"
      />

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-editorial space-y-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {customServiceFronts.map((service) => (
              <article
                key={service.title}
                className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-3">
                  <h2 className="font-display text-[22px] font-semibold tracking-[-0.025em] text-[#111114]">
                    {service.title}
                  </h2>
                  <p className="text-[14.5px] leading-relaxed text-[#52525B]">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-[#111114]/[0.09] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-[#52525B]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#274060]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="border-t border-[#111114]/[0.11] pt-14 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-[28px] font-semibold tracking-[-0.03em] text-[#111114] sm:text-[34px]">
                Fluxo de trabalho em quatro etapas
              </h2>
              <p className="text-[15px] text-[#52525B]">
                Cada projeto avança com visibilidade técnica e validação na rotina real da empresa.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processStages.map((stage) => (
                <div key={stage.step} className="surface-card rounded-2xl p-6 space-y-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111114]/15 bg-[#F4F4F1] font-technical text-[13px] font-semibold text-[#111114]">
                    {stage.step}
                  </span>
                  <h3 className="font-display text-[17px] font-semibold text-[#111114]">
                    {stage.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#52525B]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/contato" className="group btn-pill-primary px-6 py-3">
                <span>Conversar sobre projeto sob medida</span>
                <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
              </Link>
              <Link href="/produtos" className="btn-pill-secondary px-5 py-3">
                Ver sistemas construídos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
