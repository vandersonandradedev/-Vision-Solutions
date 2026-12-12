import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ProductVisual } from "@/components/products/product-visual";
import { saasProducts } from "@/data/saas-products";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Conheça os seis sistemas verticais da Vision Solutions: TorqueOS, MesaGo, Emittee, Retail-OS, BarberCRM e SynDent.",
};

export default function ProdutosPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        section="Produtos"
        title="Seis sistemas construídos para operações reais."
        description="Cada produto nasce de um problema operacional concreto que não cabe em planilhas nem em ERPs genéricos. Arquitetura própria, stack atual e foco em uso diário."
      />

      <nav
        aria-label="Índice de produtos"
        className="border-b border-white/[0.08] bg-[#0C0C0E]"
      >
        <div className="mx-auto max-w-editorial px-5 sm:px-8 py-4 flex items-center gap-2 overflow-x-auto">
          {saasProducts.map((product) => (
            <a
              key={product.slug}
              href={`#${product.slug}`}
              className="shrink-0 inline-flex items-center px-3 py-1.5 rounded-md border border-white/[0.08] bg-[#111113] hover:border-white/[0.2] text-[12.5px] text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
            >
              {product.name}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 divide-y divide-white/[0.08]">
          {saasProducts.map((product, index) => {
            const isReverse = index % 2 === 1;

            return (
              <article
                id={product.slug}
                key={product.slug}
                className="scroll-mt-24 py-14 sm:py-20 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                <div className={`lg:col-span-5 space-y-5 ${isReverse ? "lg:order-2" : ""}`}>
                  <div className="text-[13px] text-[#A1A1AA]">
                    {product.category}
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.1]">
                      {product.name}
                    </h2>
                    <p className="text-[14.5px] text-[#A1A1AA] leading-[1.65]">
                      {product.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div className="text-[12.5px] font-medium text-[#71717A]">
                      Módulos operacionais
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {product.modules.map((mod) => (
                        <li key={mod} className="text-[13px] text-[#EDEDEF]/90">
                          {mod}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="text-[12.5px] font-medium text-[#71717A]">
                      Tecnologias
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded border border-white/[0.08] bg-[#111113] font-technical text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/produtos/${product.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13px] font-medium transition-colors"
                    >
                      <span>Ver detalhes</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contato?interesse=${product.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-white/[0.12] hover:border-white/[0.25] text-[13px] text-[#EDEDEF] transition-colors"
                    >
                      <span>Solicitar demonstração</span>
                    </Link>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${isReverse ? "lg:order-1" : ""}`}>
                  <ProductVisual product={product} priority={index === 0} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[13px] font-medium text-[#71717A]">
                Software sob encomenda
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#EDEDEF]">
                Sua operação tem regras que nenhum produto pronto cobre?
              </h3>
              <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed">
                Desenhamos e entregamos ERPs, portais multi-tenant e integrações fiscais sob medida para a sua empresa.
              </p>
            </div>

            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors shrink-0"
            >
              <span>Entrar em contato</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
