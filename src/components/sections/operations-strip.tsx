import Link from "next/link";
import { saasProducts } from "@/data/saas-products";
import { StatusBadge } from "@/components/ui/status-badge";

export function OperationsStrip() {
  return (
    <section
      aria-label="Portfólio em operação"
      className="border-y border-white/[0.08] bg-[#0C0C0E]"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 py-6 sm:py-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
            Portfólio ativo · 06 sistemas
          </span>
          <Link
            href="/produtos"
            className="font-technical text-[11px] text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
          >
            Ver índice completo →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-white/[0.08] border border-white/[0.08] rounded-lg overflow-hidden">
          {saasProducts.map((product) => (
            <Link
              key={product.slug}
              href={`/produtos/${product.slug}`}
              className="group bg-[#0E0E11] hover:bg-[#141418] p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-technical text-[11px] text-[#71717A]">
                  {product.order}
                </span>
                <StatusBadge status={product.status} />
              </div>

              <div>
                <div className="text-[14px] font-medium text-[#EDEDEF] group-hover:text-white tracking-[-0.01em]">
                  {product.name}
                </div>
                <div className="text-[11.5px] text-[#71717A] truncate mt-0.5">
                  {product.category}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
