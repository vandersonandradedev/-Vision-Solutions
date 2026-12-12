import { processSteps } from "@/data/services";
import { FadeIn } from "@/components/motion/FadeIn";

export function HowWeWorkSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#0A0A0B] border-b border-white/[0.08]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FF6A3D]" aria-hidden="true" />
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              02 · Como Trabalhamos
            </span>
          </div>
          <h2 className="text-[clamp(1.8rem,3.4vw,2.85rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.08]">
            Do fluxo de campo ao código em produção, sem atalhos.
          </h2>
        </div>

        <FadeIn>
          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08] border-b">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline"
              >
                <div className="lg:col-span-1 font-technical text-[12px] text-[#FF6A3D]">
                  {step.number}
                </div>
                <div className="lg:col-span-4 text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
                  {step.title}
                </div>
                <div className="lg:col-span-3 text-[13.5px] font-medium text-[#A1A1AA]">
                  {step.summary}
                </div>
                <p className="lg:col-span-4 text-[14px] text-[#71717A] leading-[1.6]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
