import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { techLayers } from "@/data/tech-stack";
import { principles } from "@/data/principles";

export const metadata: Metadata = {
  title: "Tecnologia",
  description:
    "Arquitetura em cinco camadas, TypeScript ponta a ponta, PostgreSQL com isolamento multi-tenant, filas BullMQ e emissão fiscal nativa.",
};

export default function TecnologiaPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        code="03"
        eyebrow="Engenharia & Arquitetura"
        title="Cinco camadas integradas com tipagem estrita ponta a ponta."
        description="Todos os produtos e sistemas sob medida da Vision Solutions compartilham padrões rigorosos de isolamento multi-tenant, filas resilientes e persistência relacional."
      />

      {/* Spec Sheet */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-8">
          <div className="space-y-2">
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Topologia da stack
            </span>
            <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF]">
              Especificação técnica por camada.
            </h2>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111113] overflow-hidden">
            <div className="hidden lg:grid lg:grid-cols-12 gap-6 px-6 py-3.5 border-b border-white/[0.08] bg-[#151518] font-technical text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              <div className="lg:col-span-1">#</div>
              <div className="lg:col-span-3">Camada</div>
              <div className="lg:col-span-4">Tecnologias</div>
              <div className="lg:col-span-4">Responsabilidade</div>
            </div>

            <div className="divide-y divide-white/[0.07]">
              {techLayers.map((layer) => (
                <div
                  key={layer.index}
                  className="px-5 py-5 sm:px-6 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                >
                  <div className="lg:col-span-1 font-technical text-[12px] text-[#FF6A3D]">
                    {layer.index}
                  </div>
                  <div className="lg:col-span-3 space-y-0.5">
                    <div className="text-[15.5px] font-medium text-[#EDEDEF]">
                      {layer.layer}
                    </div>
                    <div className="font-technical text-[11px] text-[#71717A]">
                      {layer.role}
                    </div>
                  </div>
                  <div className="lg:col-span-4 flex flex-wrap gap-1.5">
                    {layer.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded border border-white/[0.08] bg-[#0A0A0B] font-technical text-[11px] text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="lg:col-span-4 text-[14px] text-[#A1A1AA] leading-relaxed">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Guarantees */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08] bg-[#0C0C0E]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Padrões de código
            </span>
            <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF]">
              Decisões técnicas aplicadas em todos os repositórios.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
            {principles.map((item) => (
              <div key={item.code} className="bg-[#111113] p-6 sm:p-8 space-y-2.5">
                <div className="font-technical text-[11px] text-[#FF6A3D]">
                  {item.code}
                </div>
                <h3 className="text-[18px] font-medium text-[#EDEDEF]">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#EDEDEF]">
              Quer revisar a arquitetura para o seu cenário?
            </h2>
            <p className="text-[14.5px] text-[#A1A1AA]">
              Avaliamos requisitos de banco, integrações fiscais e implantação sem rodeios.
            </p>
          </div>
          <Link
            href="/contato"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors shrink-0"
          >
            <span>Falar com engenharia</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
