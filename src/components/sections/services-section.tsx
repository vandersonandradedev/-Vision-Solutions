import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { coreSolutions } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#0A0A0B] border-b border-white/[0.08]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Context */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FF6A3D]" aria-hidden="true" />
              <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                04 · Sob Medida
              </span>
            </div>

            <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.1]">
              Quando nenhum SaaS pronto acompanha o seu processo.
            </h2>

            <p className="text-[14.5px] text-[#A1A1AA] leading-[1.65]">
              Além dos seis produtos próprios, projetamos ERPs, plataformas multi-tenant, integrações SEFAZ/WhatsApp e filas assíncronas dedicadas à sua regra de negócio.
            </p>

            <div className="pt-1">
              <Link
                href="/servicos"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#EDEDEF] hover:text-[#FF6A3D] transition-colors"
              >
                <span>Detalhar escopo de serviços</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 Hairline Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
            {coreSolutions.map((solution) => (
              <div
                key={solution.code}
                className="bg-[#111113] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="font-technical text-[11px] text-[#71717A]">
                    {solution.code}
                  </div>
                  <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
                    {solution.title}
                  </h3>
                  <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
                    {solution.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-white/[0.07] space-y-1.5">
                  {solution.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-[12.5px] text-[#A1A1AA] flex items-start gap-2"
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
      </div>
    </section>
  );
}
