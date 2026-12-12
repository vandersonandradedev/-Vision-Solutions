import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { saasProducts } from "@/data/saas-products";
import { ProductVisual } from "@/components/products/product-visual";

export function HeroSection() {
  const featuredProduct = saasProducts[0];

  return (
    <section className="bg-[#0A0A0B] pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-white/[0.08]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <div className="max-w-4xl">
          <h1 className="text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold tracking-[-0.035em] text-[#EDEDEF] leading-[1.04]">
            Sistemas de gestão e projetos de software sob medida.
          </h1>

          <p className="mt-5 sm:mt-6 text-[16px] sm:text-[18px] text-[#A1A1AA] leading-[1.6] max-w-2xl">
            Desenvolvemos plataformas próprias para oficinas, restaurantes, varejo, barbearias, clínicas e emissão fiscal, além de sistemas sob encomenda.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href="#produtos"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              <span>Ver produtos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/[0.14] bg-[#111113] hover:border-white/[0.26] hover:bg-[#17171A] text-[#EDEDEF] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              <span>Entrar em contato</span>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {featuredProduct && (
          <div className="mt-12 sm:mt-16">
            <ProductVisual product={featuredProduct} priority />
          </div>
        )}
      </div>
    </section>
  );
}
