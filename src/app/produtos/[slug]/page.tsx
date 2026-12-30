import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getProductBySlug, saasProducts } from "@/data/saas-products";
import { ProductVisual } from "@/components/products/product-visual";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return saasProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Sistema não encontrado" };
  }
  return {
    title: product.name,
    description: product.oneLiner,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const currentIndex = saasProducts.findIndex((p) => p.slug === slug);
  const product = currentIndex >= 0 ? saasProducts[currentIndex] : undefined;

  if (!product) {
    notFound();
  }

  const prevProduct =
    saasProducts[(currentIndex - 1 + saasProducts.length) % saasProducts.length];
  const nextProduct = saasProducts[(currentIndex + 1) % saasProducts.length];

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <header className="border-b border-[#111114]/[0.11] px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-editorial space-y-6">
          <Link
            href="/produtos"
            className="pressable inline-flex items-center gap-2 text-[13.5px] font-medium text-[#52525B] hover:text-[#111114]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Todos os sistemas</span>
          </Link>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <div className="text-[14px] font-medium text-[#274060]">
                {product.category}
              </div>
              <h1 className="font-display text-[38px] font-semibold leading-[1.03] tracking-[-0.04em] text-[#111114] sm:text-[56px]">
                {product.name}
              </h1>
              <p className="text-[16.5px] leading-relaxed text-[#52525B] sm:text-[18px]">
                {product.oneLiner}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/contato?assunto=${product.slug}`}
                className="group btn-pill-primary px-6 py-3"
              >
                <span>Solicitar projeto ou demonstração</span>
                <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-editorial space-y-14">
          <div className="surface-card rounded-2xl p-4 sm:p-6">
            <ProductVisual product={product} priority />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <h2 className="font-display text-[24px] font-semibold tracking-[-0.03em] text-[#111114]">
                  Visão da operação
                </h2>
                <p className="text-[15.5px] leading-relaxed text-[#52525B]">
                  {product.description}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#111114]/[0.11] pt-6">
                <h3 className="text-[15px] font-semibold text-[#111114]">
                  Para quem foi desenhado
                </h3>
                <p className="text-[15px] leading-relaxed text-[#52525B]">
                  {product.audience}
                </p>
              </div>

              <div className="space-y-4 border-t border-[#111114]/[0.11] pt-6">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#111114]">
                  Destaques de engenharia
                </h3>
                <ul className="space-y-3">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-[14.5px] text-[#52525B]">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#274060]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="surface-card rounded-2xl p-6 space-y-5">
                <div className="space-y-1 border-b border-[#111114]/[0.09] pb-4">
                  <h3 className="text-[14px] font-semibold text-[#111114]">Arquitetura</h3>
                  <p className="font-technical text-[13px] text-[#274060]">
                    {product.architecture}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[14px] font-semibold text-[#111114]">
                    Módulos incluídos
                  </h3>
                  <ul className="divide-y divide-[#111114]/[0.08] border-t border-b border-[#111114]/[0.08]">
                    {product.modules.map((mod) => (
                      <li key={mod} className="py-2.5 text-[14px] text-[#52525B]">
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-[14px] font-semibold text-[#111114]">
                    Stack utilizada
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {product.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-technical rounded-md border border-[#111114]/[0.11] bg-[#F4F4F1] px-2.5 py-1 text-[11.5px] text-[#111114]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <nav
            aria-label="Navegação entre sistemas"
            className="grid grid-cols-1 gap-4 border-t border-[#111114]/[0.11] pt-10 sm:grid-cols-2"
          >
            {prevProduct && (
              <Link
                href={`/produtos/${prevProduct.slug}`}
                className="surface-card surface-card-interactive flex items-center justify-between rounded-xl p-5"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#63636D]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Sistema anterior
                  </span>
                  <div className="font-display text-[19px] font-semibold text-[#111114]">
                    {prevProduct.name}
                  </div>
                </div>
              </Link>
            )}

            {nextProduct && (
              <Link
                href={`/produtos/${nextProduct.slug}`}
                className="surface-card surface-card-interactive flex items-center justify-between rounded-xl p-5 sm:text-right sm:flex-row-reverse"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#63636D] sm:justify-end">
                    Próximo sistema
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="font-display text-[19px] font-semibold text-[#111114]">
                    {nextProduct.name}
                  </div>
                </div>
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}
