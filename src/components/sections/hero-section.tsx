import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { saasProducts } from "@/data/saas-products";
import { ProductVisual } from "@/components/products/product-visual";

export function HeroSection() {
  const featuredProduct = saasProducts[0];

  return (
    <section className="relative bg-[#0A0A0B] overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-hairline-grid opacity-60 [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-editorial px-5 sm:px-8">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FF6A3D]" aria-hidden="true" />
            <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Vision Solutions · Software House &amp; SaaS Studio
            </span>
          </div>

          <h1 className="text-[clamp(2.35rem,5.2vw,4.5rem)] font-semibold tracking-[-0.035em] text-[#EDEDEF] leading-[1.03]">
            Software de gestão para quem{" "}
            <span className="font-serif italic font-normal">opera</span> de verdade.
          </h1>

          <p className="mt-5 sm:mt-6 text-[16px] sm:text-[18px] text-[#A1A1AA] leading-[1.6] max-w-2xl">
            Seis plataformas verticais próprias e engenharia sob medida para tirar oficinas, varejo, restaurantes, clínicas e emissão fiscal do improviso.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href="#produtos"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              <span>Explorar os 6 produtos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/[0.14] bg-[#111113] hover:border-white/[0.26] hover:bg-[#17171A] text-[#EDEDEF] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              <span>Falar com engenharia</span>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Product Stage */}
        {featuredProduct && (
          <div className="mt-12 sm:mt-16">
            <ProductVisual product={featuredProduct} priority />
          </div>
        )}
      </div>
    </section>
  );
}
