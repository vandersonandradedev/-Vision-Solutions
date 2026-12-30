"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/#sob-medida", label: "Sob medida" },
  { href: "/#processo", label: "Processo" },
  { href: "/produtos", label: "Sistemas" },
  { href: "/sobre", label: "Sobre" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className="navbar-shell sticky top-0 z-40 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-editorial items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="pressable inline-flex items-center gap-2.5 text-[#111114] focus-visible:rounded-md"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-icon.png"
            alt="Vision Solutions"
            className="h-6 w-6 rounded-[5px] object-cover border border-[#111114]/15"
          />
          <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-[#111114]">
            Vision
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/produtos"
                ? pathname.startsWith("/produtos")
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive ? "true" : "false"}
                className="nav-underline text-[13.5px] font-medium text-[#52525B] hover:text-[#111114] transition-colors duration-150"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href="/contato" className="group btn-pill-primary hidden sm:inline-flex px-4 py-2">
            <span>Iniciar projeto</span>
            <ArrowUpRight className="h-3.5 w-3.5 arrow-nudge" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111114]/15 bg-white/80 text-[#111114] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        data-open={menuOpen ? "true" : "false"}
        aria-hidden={!menuOpen}
        className="mobile-drawer-panel absolute inset-x-0 top-full border-b border-[#111114]/10 bg-[#F4F4F1] px-5 py-5 shadow-lg md:hidden"
      >
        <nav aria-label="Menu móvel" className="flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              className="pressable rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#111114] hover:bg-black/[0.04]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/servicos"
            tabIndex={menuOpen ? 0 : -1}
            className="pressable rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#52525B] hover:bg-black/[0.04]"
          >
            Serviços e escopo
          </Link>
          <Link
            href="/tecnologia"
            tabIndex={menuOpen ? 0 : -1}
            className="pressable rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#52525B] hover:bg-black/[0.04]"
          >
            Arquitetura e stack
          </Link>
          <div className="pt-3 mt-2 border-t border-[#111114]/10">
            <Link
              href="/contato"
              tabIndex={menuOpen ? 0 : -1}
              className="btn-pill-primary w-full py-2.5"
            >
              Iniciar projeto
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
