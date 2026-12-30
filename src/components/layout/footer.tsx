import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { contact } from "@/data/contact";
import { saasProducts } from "@/data/saas-products";

interface FooterProps {
  compactDock?: boolean;
}

export function Footer({ compactDock = false }: FooterProps) {
  return (
    <footer className="border-t border-[#111114]/[0.11] bg-[#EAEAE5]/65 text-[#111114]">
      <div className="mx-auto max-w-editorial px-5 py-8 pb-16 sm:px-8 sm:py-14 sm:pb-14">
        {!compactDock && (
          <div className="mb-8 pb-8 sm:mb-12 sm:pb-12 border-b border-[#111114]/[0.11] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-[24px] sm:text-[36px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#111114]">
                Vamos tirar sua próxima operação da planilha.
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#52525B] leading-relaxed">
                Software sob encomenda com conversa técnica direta desde o primeiro contato.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contato" className="group btn-pill-primary px-5 py-2.5 sm:px-6 sm:py-3">
                <span>Agendar conversa técnica</span>
                <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
              </Link>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary px-4 py-2.5 sm:px-5 sm:py-3"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-12 lg:gap-10">
          <div className="col-span-2 lg:col-span-4 space-y-2.5">
            <div className="inline-flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-icon.png"
                alt="Vision Solutions"
                className="h-6 w-6 rounded-[5px] object-cover border border-[#111114]/15"
              />
              <span className="font-display text-[17px] font-semibold tracking-[-0.03em]">
                Vision Solutions
              </span>
            </div>
            <p className="text-[13.5px] sm:text-[14px] text-[#52525B] leading-snug sm:leading-relaxed max-w-sm">
              Engenharia de software sob encomenda e sistemas verticais com código tipado de ponta a ponta.
            </p>
            <p className="text-[12.5px] sm:text-[13px] text-[#63636D]">{contact.location}</p>
          </div>

          <div className="col-span-1 lg:col-span-3 space-y-2.5">
            <h3 className="text-[12.5px] sm:text-[13px] font-semibold text-[#111114]">
              Sistemas próprios
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-[13px] sm:text-[14px] text-[#52525B]">
              {saasProducts.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/produtos/${product.slug}`}
                    className="hover:text-[#111114] transition-colors duration-150"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2 space-y-2.5">
            <h3 className="text-[12.5px] sm:text-[13px] font-semibold text-[#111114]">
              Estúdio
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-[13px] sm:text-[14px] text-[#52525B]">
              <li>
                <Link href="/servicos" className="hover:text-[#111114] transition-colors duration-150">
                  Serviços sob medida
                </Link>
              </li>
              <li>
                <Link href="/tecnologia" className="hover:text-[#111114] transition-colors duration-150">
                  Tecnologia
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-[#111114] transition-colors duration-150">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-[#111114] transition-colors duration-150">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3 space-y-2.5">
            <h3 className="text-[12.5px] sm:text-[13px] font-semibold text-[#111114]">
              Canais diretos
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-[#52525B] lg:block lg:space-y-2 lg:text-[14px]">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#111114] transition-colors duration-150 break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#274060]" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#111114] transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#274060]" aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111114] transition-colors duration-150"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={contact.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111114] transition-colors duration-150"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 pt-5 sm:mt-12 sm:pt-6 border-t border-[#111114]/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 text-[12.5px] sm:text-[13px] text-[#63636D]">
          <p>© {new Date().getFullYear()} Vision Solutions. Software sob encomenda.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <Link href="/privacidade" className="hover:text-[#111114] transition-colors duration-150">
              Privacidade
            </Link>
            <Link href="/termos" className="hover:text-[#111114] transition-colors duration-150">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
