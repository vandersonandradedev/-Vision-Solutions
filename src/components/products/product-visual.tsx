import React from "react";
import type { SaasProduct } from "@/data/saas-products";
import { EmitteeMockup } from "./emittee-mockup";
import { SynDentMockup } from "./syndent-mockup";

interface ProductVisualProps {
  product: SaasProduct;
  priority?: boolean;
  compact?: boolean;
}

export function ProductVisual({
  product,
  priority = false,
  compact = false,
}: ProductVisualProps) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-1.5 sm:p-2">
      <div className="rounded-lg overflow-hidden bg-[#0A0A0B] border border-white/[0.06]">
        {product.image ? (
          <div className="relative aspect-[21/10] w-full bg-[#0A0A0B]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={`${product.name} — ${product.category}`}
              loading={priority ? "eager" : "lazy"}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ) : product.slug === "emittee" ? (
          <EmitteeMockup compact={compact} />
        ) : (
          <SynDentMockup compact={compact} />
        )}
      </div>

      <div className="px-2.5 pt-2 pb-1 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#71717A]">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[#A1A1AA]">{product.name}</span>
          <span>{product.category}</span>
        </div>
        <span>{product.architecture}</span>
      </div>
    </div>
  );
}
