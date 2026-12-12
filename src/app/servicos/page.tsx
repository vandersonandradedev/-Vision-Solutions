import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { coreSolutions, processSteps } from "@/data/services";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Engenharia de software sob medida: ERPs, plataformas SaaS multi-tenant, integrações SEFAZ/WhatsApp e filas assíncronas.",
};

export default function ServicosPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        code="02"
        eyebrow="Engenharia Sob Medida"
        title="Arquitetura desenhada para a regra real da sua operação."
        description="Não adaptamos pacotes genéricos para parecerem personalizados. Projetamos, construímos e mantemos o sistema em volta do fluxo que sua empresa precisa operar."
      />

      {/* Capabilities Grid */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Frentes de entrega
            </span>
            <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.1]">
              Quatro frentes técnicas que sustentam a operação.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
            {coreSolutions.map((solution) => (
              <div
                key={solution.code}
                className="bg-[#111113] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="font-technical text-[11px] text-[#FF6A3D]">
                    {solution.code}
                  </div>
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
                    {solution.title}
                  </h3>
                  <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed">
                    {solution.description}
                  </p>
                </div>

                <ul className="pt-5 border-t border-white/[0.07] space-y-2">
                  {solution.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-[13.5px] text-[#EDEDEF]/85 flex items-start gap-2.5"
                    >
                      <span className="font-technical text-[#FF6A3D]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08] bg-[#0C0C0E]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Processo de trabalho
            </span>
            <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.1]">
              Ciclos curtos com validação na operação real.
            </h2>
          </div>

          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08] border-b">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline"
              >
                <div className="lg:col-span-1 font-technical text-[12px] text-[#FF6A3D]">
                  {step.number}
                </div>
                <div className="lg:col-span-4 text-[18px] font-medium text-[#EDEDEF]">
                  {step.title}
                </div>
                <div className="lg:col-span-3 text-[13.5px] text-[#A1A1AA]">
                  {step.summary}
                </div>
                <p className="lg:col-span-4 text-[14px] text-[#71717A] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#EDEDEF]">
                Pronto para estruturar o sistema da sua empresa?
              </h2>
              <p className="text-[14.5px] text-[#A1A1AA]">
                Conversa técnica direta com quem escreve e mantém a arquitetura.
              </p>
            </div>
            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors shrink-0"
            >
              <span>Solicitar diagnóstico</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
