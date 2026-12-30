"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { saasProducts } from "@/data/saas-products";
import { ProductVisual } from "@/components/products/product-visual";

const FILTER_GROUPS = [
  { id: "todos", label: "Todos" },
  { id: "erp", label: "ERP e Varejo" },
  { id: "atendimento", label: "Serviços e Clínicas" },
  { id: "fiscal", label: "Fiscal e Food Service" },
] as const;

type FilterGroupId = (typeof FILTER_GROUPS)[number]["id"];

function matchesFilter(slug: string, filter: FilterGroupId): boolean {
  if (filter === "todos") return true;
  if (filter === "erp") return slug === "torqueos" || slug === "retail-os";
  if (filter === "atendimento") return slug === "barbercrm" || slug === "syndent";
  if (filter === "fiscal") return slug === "emittee" || slug === "mesago";
  return true;
}

export function ProductsCatalog() {
  const [filter, setFilter] = useState<FilterGroupId>("todos");
  const visibleProducts = saasProducts.filter((p) => matchesFilter(p.slug, filter));

  return (
    <div className="space-y-10">
      <div
        role="group"
        aria-label="Filtrar sistemas por segmento"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTER_GROUPS.map((group) => {
          const active = filter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setFilter(group.id)}
              aria-pressed={active}
              className={`pressable rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-150 ${
                active
                  ? "bg-[#111114] text-[#F4F4F1]"
                  : "border border-[#111114]/15 bg-white text-[#52525B] hover:border-[#111114]/35 hover:text-[#111114]"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {visibleProducts.map((product) => (
          <article
            key={product.slug}
            className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[13px] font-medium text-[#274060]">
                    {product.category}
                  </div>
                  <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-[#111114]">
                    {product.name}
                  </h2>
                </div>
                <span className="font-technical rounded-md border border-[#111114]/[0.1] bg-[#F4F4F1] px-2.5 py-1 text-[11px] text-[#52525B]">
                  {product.architecture}
                </span>
              </div>

              <ProductVisual product={product} compact />

              <p className="text-[14.5px] leading-relaxed text-[#52525B]">
                {product.description}
              </p>
            </div>

            <div className="space-y-5 border-t border-[#111114]/[0.09] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-technical rounded-md border border-[#111114]/[0.1] bg-[#F4F4F1] px-2 py-0.5 text-[11px] text-[#111114]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/produtos/${product.slug}`}
                  className="group btn-pill-primary px-5 py-2.5 text-[13px]"
                >
                  <span>Explorar arquitetura</span>
                  <ArrowUpRight className="h-3.5 w-3.5 arrow-nudge" aria-hidden="true" />
                </Link>
                <Link
                  href={`/contato?assunto=${product.slug}`}
                  className="pressable text-[13.5px] font-medium text-[#52525B] hover:text-[#111114]"
                >
                  Falar sobre este sistema
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
