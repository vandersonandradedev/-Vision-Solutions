import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { techLayers } from "@/data/tech-stack";

export const metadata: Metadata = {
  title: "Arquitetura e Stack",
  description:
    "Tecnologias usadas pela Vision Solutions na construção de sistemas sob medida e plataformas SaaS: Next.js, NestJS, Fastify, PostgreSQL com RLS, BullMQ, Redis e Electron.",
};

export default function TecnologiaPage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Arquitetura construída para durar."
        description="Escolhemos ferramentas maduras e tipagem estrita do esquema do banco à interface para manter código legível, seguro e fácil de evoluir."
        backHref="/"
      />

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-editorial space-y-12">
          <div className="divide-y divide-[#111114]/[0.11] border-t border-b border-[#111114]/[0.11]">
            {techLayers.map((item) => (
              <div
                key={item.layer}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="space-y-1 lg:col-span-4">
                  <span className="font-technical text-[12px] text-[#274060]">
                    {item.role}
                  </span>
                  <h2 className="font-display text-[22px] font-semibold tracking-[-0.025em] text-[#111114]">
                    {item.layer}
                  </h2>
                </div>

                <div className="space-y-4 lg:col-span-8">
                  <p className="text-[15px] leading-relaxed text-[#52525B]">
                    {item.detail}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-technical rounded-md border border-[#111114]/[0.12] bg-white px-3 py-1 text-[12px] text-[#111114]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#111114]/[0.11] bg-white p-6 sm:p-8">
            <div className="space-y-1">
              <h3 className="font-display text-[20px] font-semibold text-[#111114]">
                Quer avaliar a arquitetura ideal para sua operação?
              </h3>
              <p className="text-[14.5px] text-[#52525B]">
                Alinhamos banco, integrações fiscais e estratégia de entrega antes de escrever a primeira linha.
              </p>
            </div>
            <Link href="/contato" className="group btn-pill-primary px-5 py-2.5">
              <span>Falar com engenharia</span>
              <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
