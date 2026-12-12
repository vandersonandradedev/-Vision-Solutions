import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { saasProducts } from "@/data/saas-products";
import { contact } from "@/data/contact";

const COMPANY_LINKS = [
  { label: "Produtos", href: "/produtos" },
  { label: "Serviços", href: "/servicos" },
  { label: "Tecnologia", href: "/tecnologia" },
  { label: "Sobre nós", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0B] text-[#EDEDEF]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="Vision Solutions Home"
            >
              <Image
                src="/icon-192.png"
                alt="Vision Solutions"
                width={26}
                height={26}
                className="w-[26px] h-[26px] rounded-md border border-white/[0.12]"
              />
              <span className="text-[14px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
                Vision Solutions
              </span>
            </Link>

            <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed max-w-xs">
              Estúdio de SaaS verticais e engenharia de software sob medida para operações reais.
            </p>

            <div className="font-technical text-[11px] text-[#71717A]">
              {contact.location}
            </div>
          </div>

          {/* Products Column */}
          <div className="md:col-span-3 space-y-3.5">
            <div className="font-technical text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              Produtos
            </div>
            <ul className="space-y-2">
              {saasProducts.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/produtos/${product.slug}`}
                    className="group flex items-center justify-between text-[13.5px] text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
                  >
                    <span>{product.name}</span>
                    <span className="font-technical text-[10.5px] text-[#71717A] group-hover:text-[#A1A1AA]">
                      {product.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-2 space-y-3.5">
            <div className="font-technical text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              Empresa
            </div>
            <ul className="space-y-2">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal Column */}
          <div className="md:col-span-3 space-y-3.5">
            <div className="font-technical text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              Contato direto
            </div>
            <div className="space-y-2 text-[13.5px]">
              <a
                href={`mailto:${contact.email}`}
                className="block text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors break-all"
              >
                {contact.email}
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#EDEDEF] transition-colors"
              >
                <span>WhatsApp ({contact.phone})</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="pt-2 flex items-center gap-4 text-[12px] text-[#71717A]">
              <Link href="/privacidade" className="hover:text-[#A1A1AA] transition-colors">
                Privacidade
              </Link>
              <Link href="/termos" className="hover:text-[#A1A1AA] transition-colors">
                Termos
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#71717A]">
          <span>© {year} Vision Solutions. Todos os direitos reservados.</span>
          <div className="flex items-center gap-4">
            <a
              href={contact.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EDEDEF] transition-colors"
            >
              GitHub
            </a>
            <a
              href={contact.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EDEDEF] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={contact.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EDEDEF] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
