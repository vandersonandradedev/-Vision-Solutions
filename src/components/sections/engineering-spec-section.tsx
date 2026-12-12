import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { techLayers } from "@/data/tech-stack";

export function EngineeringSpecSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#0C0C0E] border-b border-white/[0.08]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FF6A3D]" aria-hidden="true" />
              <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                03 · Spec Sheet de Engenharia
              </span>
            </div>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.85rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.08]">
              Arquitetura padronizada da tela ao banco relacional.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/tecnologia"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
            >
              <span>Ver arquitetura completa</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Specification Table */}
        <div className="rounded-xl border border-white/[0.08] bg-[#111113] overflow-hidden">
          <div className="hidden lg:grid lg:grid-cols-12 gap-6 px-6 py-3.5 border-b border-white/[0.08] bg-[#151518] font-technical text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
            <div className="lg:col-span-1">#</div>
            <div className="lg:col-span-3">Camada</div>
            <div className="lg:col-span-4">Stack Aplicada</div>
            <div className="lg:col-span-4">Garantia Operacional</div>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {techLayers.map((layer) => (
              <div
                key={layer.index}
                className="px-5 py-5 sm:px-6 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
              >
                <div className="lg:col-span-1 font-technical text-[12px] text-[#71717A]">
                  {layer.index}
                </div>

                <div className="lg:col-span-3 space-y-0.5">
                  <div className="text-[15px] font-medium text-[#EDEDEF]">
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

                <p className="lg:col-span-4 text-[13.5px] text-[#A1A1AA] leading-relaxed">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
