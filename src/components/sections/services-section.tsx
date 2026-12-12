import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { coreSolutions } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#0A0A0B] border-b border-white/[0.08]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.1]">
              Quando nenhum sistema pronto acompanha a sua operação.
            </h2>

            <p className="text-[14.5px] text-[#A1A1AA] leading-[1.65]">
              Além dos seis produtos próprios, projetamos ERPs, plataformas multi-tenant, integrações SEFAZ e WhatsApp, e rotinas em segundo plano dedicadas à sua empresa.
            </p>

            <div className="pt-1">
              <Link
                href="/servicos"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#EDEDEF] hover:text-[#A1A1AA] transition-colors"
              >
                <span>Detalhar escopo de serviços</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
            {coreSolutions.map((solution) => (
              <div
                key={solution.title}
                className="bg-[#111113] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
                    {solution.title}
                  </h3>
                  <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
                    {solution.description}
                  </p>
                </div>

                <ul className="pt-3 border-t border-white/[0.07] divide-y divide-white/[0.05]">
                  {solution.deliverables.map((item) => (
                    <li
                      key={item}
                      className="py-1.5 text-[12.5px] text-[#A1A1AA]"
                    >
                      {item}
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
