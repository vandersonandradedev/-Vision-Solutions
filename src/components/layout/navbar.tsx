"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { saasProducts } from "@/data/saas-products";

const NAV_LINKS = [
  { label: "Produtos", href: "/produtos" },
  { label: "Serviços", href: "/servicos" },
  { label: "Tecnologia", href: "/tecnologia" },
  { label: "Sobre", href: "/sobre" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#0A0A0B]/88 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <div className="h-16 flex items-center justify-between gap-6">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Vision Solutions — Página inicial"
          >
            <Image
              src="/icon-192.png"
              alt="Vision Solutions"
              width={28}
              height={28}
              priority
              className="w-7 h-7 rounded-md border border-white/[0.12] shrink-0"
            />
            <span className="text-[14px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
              Vision Solutions
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[13.5px] transition-colors duration-200 ${
                    isActive
                      ? "text-[#EDEDEF] font-medium"
                      : "text-[#A1A1AA] hover:text-[#EDEDEF]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute left-3.5 right-3.5 bottom-1 h-[1.5px] bg-[#FF6A3D]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contato"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13px] font-medium tracking-[-0.01em] transition-colors"
            >
              <span>Falar com a gente</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-md border border-white/[0.1] bg-[#111113] flex items-center justify-center text-[#EDEDEF]"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0A0A0B] border-t border-white/[0.08] overflow-y-auto">
          <div className="px-5 py-6 flex flex-col justify-between min-h-full gap-8">
            <div className="space-y-6">
              <nav className="divide-y divide-white/[0.07] border-y border-white/[0.07]" aria-label="Menu mobile">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4 text-[17px] font-medium text-[#EDEDEF]"
                    >
                      <span>{link.label}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? "bg-[#FF6A3D]" : "bg-white/20"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="space-y-3">
                <div className="font-technical text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  Produtos Ativos
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {saasProducts.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/produtos/${product.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2.5 rounded-md border border-white/[0.08] bg-[#111113] text-[13px] text-[#EDEDEF] flex items-center justify-between"
                    >
                      <span>{product.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08]">
              <Link
                href="/contato"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-md bg-[#EDEDEF] text-[#0A0A0B] text-[14px] font-medium"
              >
                <span>Falar com a gente</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
