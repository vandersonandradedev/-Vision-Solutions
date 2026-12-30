"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { saasProducts } from "@/data/saas-products";
import { ProductVisual } from "@/components/products/product-visual";

interface ProductProofShowcaseProps {
  selectedIndex?: number;
  onSelectIndex?: (index: number) => void;
}

export function ProductProofShowcase({
  selectedIndex,
  onSelectIndex,
}: ProductProofShowcaseProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = selectedIndex ?? internalIndex;
  const setActiveIndex = onSelectIndex ?? setInternalIndex;
  const activeProduct = saasProducts[activeIndex] ?? saasProducts[0];

  if (!activeProduct) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      <div
        role="tablist"
        aria-label="Sistemas construídos pela Vision Solutions"
        className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2"
      >
        {saasProducts.map((product, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={product.slug}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`proof-panel-${product.slug}`}
              id={`proof-tab-${product.slug}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  event.preventDefault();
                  setActiveIndex((index + 1) % saasProducts.length);
                } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  setActiveIndex((index - 1 + saasProducts.length) % saasProducts.length);
                }
              }}
              className={`pressable text-left rounded-xl border px-4 py-3.5 transition-colors duration-200 ${
                isSelected
                  ? "border-[#111114] bg-[#111114] text-[#F4F4F1]"
                  : "border-[#111114]/[0.11] bg-white/80 text-[#111114] hover:border-[#111114]/30 hover:bg-white"
              }`}
            >
              <div className="font-display text-[15px] font-semibold tracking-[-0.02em]">
                {product.name}
              </div>
              <div
                className={`mt-0.5 text-[12.5px] line-clamp-1 ${
                  isSelected ? "text-[#D4D4D8]" : "text-[#63636D]"
                }`}
              >
                {product.category}
              </div>
            </button>
          );
        })}
      </div>

      <div
        key={activeProduct.slug}
        role="tabpanel"
        id={`proof-panel-${activeProduct.slug}`}
        aria-labelledby={`proof-tab-${activeProduct.slug}`}
        className="panel-swap-enter lg:col-span-8 rounded-2xl border border-[#111114]/[0.12] bg-white p-5 sm:p-7 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#111114]/[0.09]">
          <div className="space-y-1.5">
            <div className="text-[13px] font-medium text-[#274060]">
              {activeProduct.category}
            </div>
            <h3 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#111114]">
              {activeProduct.name}
            </h3>
            <p className="text-[14.5px] text-[#52525B] max-w-xl leading-relaxed">
              {activeProduct.oneLiner}
            </p>
          </div>

          <Link
            href={`/produtos/${activeProduct.slug}`}
            className="group btn-pill-primary shrink-0 px-4 py-2.5 text-[13px]"
          >
            <span>Ver detalhes técnicos</span>
            <ArrowUpRight className="h-3.5 w-3.5 arrow-nudge" aria-hidden="true" />
          </Link>
        </div>

        <ProductVisual product={activeProduct} compact />

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-2">
          <div className="sm:col-span-7 space-y-2.5">
            <h4 className="text-[13px] font-semibold text-[#111114]">
              Módulos operacionais entregues
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13.5px] text-[#52525B]">
              {activeProduct.modules.slice(0, 4).map((mod) => (
                <li key={mod} className="truncate">
                  {mod}
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-5 space-y-2.5">
            <h4 className="text-[13px] font-semibold text-[#111114]">Stack técnica</h4>
            <div className="flex flex-wrap gap-1.5">
              {activeProduct.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="font-technical rounded-md border border-[#111114]/[0.1] bg-[#F4F4F1] px-2 py-0.5 text-[11px] text-[#111114]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
