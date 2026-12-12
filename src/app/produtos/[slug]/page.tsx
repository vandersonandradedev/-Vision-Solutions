import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getProductBySlug, saasProducts } from "@/data/saas-products";
import { StatusBadge } from "@/components/ui/status-badge";
import { ProductVisual } from "@/components/products/product-visual";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return saasProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produto não encontrado",
    };
  }

  return {
    title: `${product.name} — ${product.category}`,
    description: product.oneLiner,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const currentIndex = saasProducts.findIndex((p) => p.slug === product.slug);
  const prevProduct =
    saasProducts[(currentIndex - 1 + saasProducts.length) % saasProducts.length];
  const nextProduct = saasProducts[(currentIndex + 1) % saasProducts.length];

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      {/* Breadcrumb + Hero */}
      <header className="border-b border-white/[0.08] pt-10 pb-12 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#71717A]">
            <Link href="/produtos" className="hover:text-[#EDEDEF] transition-colors">
              Produtos
            </Link>
            <span>/</span>
            <span className="text-[#A1A1AA]">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-technical text-[11px] text-[#FF6A3D]">
                  {product.order}
                </span>
                <span className="text-[12.5px] text-[#A1A1AA]">{product.category}</span>
                <StatusBadge status={product.status} />
                <span className="font-technical text-[11px] text-[#71717A]">
                  {product.architecture}
                </span>
              </div>

              <h1 className="text-[clamp(2.2rem,4.5vw,3.75rem)] font-semibold tracking-[-0.035em] text-[#EDEDEF] leading-[1.04]">
                {product.name}
              </h1>

              <p className="text-[16px] sm:text-[19px] text-[#A1A1AA] leading-[1.55] max-w-2xl">
                {product.oneLiner}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5 lg:items-end">
              <Link
                href={`/contato?interesse=${product.slug}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors w-full sm:w-auto lg:w-full"
              >
                <span>Solicitar demonstração</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/produtos"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-white/[0.12] hover:border-white/[0.24] text-[#A1A1AA] hover:text-[#EDEDEF] text-[13px] transition-colors w-full sm:w-auto lg:w-full"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Todos os produtos</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Visual Stage */}
      <section className="py-10 sm:py-14 border-b border-white/[0.08] bg-[#0C0C0E]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <ProductVisual product={product} priority />
        </div>
      </section>

      {/* Technical Dossier */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Visão geral do sistema
              </div>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#EDEDEF]/90 leading-[1.7]">
                {product.description}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 sm:p-6 space-y-2">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Para quem é
              </div>
              <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed">
                {product.audience}
              </p>
            </div>

            <div className="space-y-4">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Destaques de engenharia
              </div>
              <div className="border-t border-white/[0.08] divide-y divide-white/[0.08]">
                {product.highlights.map((item, idx) => (
                  <div key={item} className="py-4 flex items-start gap-4">
                    <span className="font-technical text-[11px] text-[#FF6A3D] mt-1 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 space-y-4">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Módulos operacionais
              </div>
              <ul className="space-y-2.5">
                {product.modules.map((mod) => (
                  <li
                    key={mod}
                    className="flex items-start gap-2.5 text-[14px] text-[#EDEDEF]/90"
                  >
                    <Check
                      className="w-4 h-4 text-[#FF6A3D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 space-y-4">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Stack &amp; Arquitetura
              </div>
              <div className="text-[13.5px] text-[#A1A1AA]">
                {product.architecture}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded border border-white/[0.08] bg-[#0A0A0B] font-technical text-[11.5px] text-[#EDEDEF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  Status atual
                </span>
                <StatusBadge status={product.status} />
              </div>
              <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
                Quer agendar uma demonstração técnica ou avaliar implantação na sua operação?
              </p>
              <Link
                href={`/contato?interesse=${product.slug}`}
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors"
              >
                <span>Conversar sobre o {product.name}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Product Navigation */}
      {prevProduct && nextProduct && (
        <section className="py-10 sm:py-12">
          <div className="mx-auto max-w-editorial px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/produtos/${prevProduct.slug}`}
              className="group rounded-xl border border-white/[0.08] bg-[#111113] hover:border-white/[0.2] p-5 flex items-center justify-between gap-4 transition-colors"
            >
              <div className="space-y-1">
                <span className="font-technical text-[11px] text-[#71717A] flex items-center gap-1.5">
                  <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                  Anterior
                </span>
                <div className="text-[16px] font-medium text-[#EDEDEF]">
                  {prevProduct.name}
                </div>
                <div className="text-[12.5px] text-[#71717A]">{prevProduct.category}</div>
              </div>
            </Link>

            <Link
              href={`/produtos/${nextProduct.slug}`}
              className="group rounded-xl border border-white/[0.08] bg-[#111113] hover:border-white/[0.2] p-5 flex items-center justify-between gap-4 text-right sm:flex-row-reverse transition-colors"
            >
              <div className="space-y-1">
                <span className="font-technical text-[11px] text-[#71717A] inline-flex items-center gap-1.5">
                  Próximo
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
                <div className="text-[16px] font-medium text-[#EDEDEF]">
                  {nextProduct.name}
                </div>
                <div className="text-[12.5px] text-[#71717A]">{nextProduct.category}</div>
              </div>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
