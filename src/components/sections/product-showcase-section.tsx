"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { saasProducts } from "@/data/saas-products";
import { ProductVisual } from "@/components/products/product-visual";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function ProductShowcaseSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    saasProducts[0]?.slug ?? "torqueos"
  );
  const reduced = useReducedMotion();

  const activeProduct =
    saasProducts.find((p) => p.slug === selectedSlug) ?? saasProducts[0];

  if (!activeProduct) return null;

  return (
    <section
      id="produtos"
      className="py-20 sm:py-28 bg-[#0A0A0B] border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.85rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.08]">
              Seis produtos construídos para fluxos específicos.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <Link
              href="/produtos"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
            >
              <span>Ver todos os produtos</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Mobile Selector */}
        <div
          className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 -mx-5 px-5"
          role="tablist"
          aria-label="Selecionar produto"
        >
          {saasProducts.map((product) => {
            const isSelected = product.slug === activeProduct.slug;
            return (
              <button
                key={product.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(product.slug)}
                className={`shrink-0 px-3.5 py-2 rounded-md border text-[13px] font-medium transition-colors ${
                  isSelected
                    ? "border-white/30 bg-[#17171A] text-[#EDEDEF]"
                    : "border-white/[0.08] bg-[#111113] text-[#A1A1AA]"
                }`}
              >
                {product.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Selector */}
          <div
            className="hidden lg:block lg:col-span-4 border border-white/[0.08] rounded-xl overflow-hidden bg-[#0D0D0F] divide-y divide-white/[0.07]"
            role="tablist"
            aria-label="Lista de produtos"
          >
            {saasProducts.map((product) => {
              const isSelected = product.slug === activeProduct.slug;
              return (
                <button
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(product.slug)}
                  className={`relative w-full text-left px-5 py-4 transition-colors ${
                    isSelected ? "bg-[#17171A]" : "hover:bg-[#111114]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#EDEDEF]"
                      aria-hidden="true"
                    />
                  )}

                  <div
                    className={`text-[15px] font-medium tracking-[-0.01em] ${
                      isSelected ? "text-[#EDEDEF]" : "text-[#A1A1AA]"
                    }`}
                  >
                    {product.name}
                  </div>
                  <div className="text-[12.5px] text-[#71717A] mt-0.5 truncate">
                    {product.category}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Stage */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.slug}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <ProductVisual product={activeProduct} compact />

                <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 sm:p-7 space-y-6">
                  <div className="pb-5 border-b border-white/[0.07] space-y-1.5 max-w-2xl">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#EDEDEF]">
                      {activeProduct.name}
                    </h3>
                    <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed">
                      {activeProduct.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-7 space-y-2.5">
                      <div className="text-[12.5px] font-medium text-[#71717A]">
                        Módulos operacionais
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                        {activeProduct.modules.map((mod) => (
                          <li key={mod} className="text-[13px] text-[#EDEDEF]/90">
                            {mod}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-5 space-y-2.5">
                      <div className="text-[12.5px] font-medium text-[#71717A]">
                        Tecnologias
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProduct.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded border border-white/[0.08] bg-[#0A0A0B] font-technical text-[11px] text-[#A1A1AA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <Link
                      href={`/produtos/${activeProduct.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13px] font-medium transition-colors"
                    >
                      <span>Ver detalhes de {activeProduct.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      href={`/contato?interesse=${activeProduct.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-white/[0.12] hover:border-white/[0.25] text-[13px] text-[#EDEDEF] transition-colors"
                    >
                      <span>Solicitar demonstração</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
