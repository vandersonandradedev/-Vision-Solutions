import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { principles } from "@/data/principles";
import { saasProducts } from "@/data/saas-products";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Quem é a Vision Solutions, como projetamos software em São Luís (MA) e os princípios por trás dos nossos seis produtos.",
};

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        code="04"
        eyebrow="Sobre a Vision Solutions"
        title="Software house e estúdio de produtos construído na prática."
        description="Sediada em São Luís (MA), a Vision Solutions projeta SaaS verticais próprios e sistemas corporativos sob medida para operações que superaram planilhas e pacotes genéricos."
      />

      {/* Manifesto */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Posicionamento
            </span>
            <h2 className="text-[clamp(1.65rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.12]">
              O gargalo raramente é a equipe. Quase sempre é a ferramenta.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15.5px] text-[#A1A1AA] leading-[1.7]">
            <p>
              Quando um sistema genérico não acompanha a regra real de uma oficina, loja, clínica ou restaurante, a equipe cria controles paralelos em planilhas, papel e mensagens soltas no WhatsApp.
            </p>
            <p>
              Construímos nossos seis produtos verticais — TorqueOS, MesaGo, Emittee, Retail-OS, BarberCRM e SynDent — observando esses fluxos de perto, modelando banco de dados, filas, emissão fiscal e atendimento em uma base única e rastreável.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08] bg-[#0C0C0E]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Princípios de engenharia
            </span>
            <h2 className="text-[clamp(1.65rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF]">
              Quatro compromissos em cada repositório.
            </h2>
          </div>

          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08] border-b">
            {principles.map((item) => (
              <div
                key={item.code}
                className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline"
              >
                <div className="lg:col-span-1 font-technical text-[12px] text-[#FF6A3D]">
                  {item.code}
                </div>
                <h3 className="lg:col-span-4 text-[18px] font-medium text-[#EDEDEF]">
                  {item.title}
                </h3>
                <p className="lg:col-span-7 text-[14.5px] text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Products Snapshot + CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Ecossistema atual
              </span>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#EDEDEF]">
                Produtos mantidos ativamente
              </h2>
            </div>

            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors self-start sm:self-auto"
            >
              <span>Entrar em contato</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
            {saasProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/produtos/${product.slug}`}
                className="bg-[#111113] hover:bg-[#16161A] p-5 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="text-[15px] font-medium text-[#EDEDEF]">
                    {product.name}
                  </div>
                  <div className="text-[12.5px] text-[#71717A]">{product.category}</div>
                </div>
                <span className="font-technical text-[11px] text-[#A1A1AA]">
                  {product.status}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
