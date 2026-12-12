import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/data/contact";

export function ContactCtaSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#0A0A0B]">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
              Contato técnico direto
            </div>
            <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.1]">
              Sua operação precisa de um dos sistemas ou de arquitetura sob medida?
            </h2>
            <p className="text-[14.5px] text-[#A1A1AA] max-w-2xl leading-relaxed">
              Você conversa diretamente com quem projeta o banco de dados, escreve a API e acompanha o deploy em produção.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#EDEDEF] hover:bg-white text-[#0A0A0B] text-[13.5px] font-medium transition-colors w-full sm:w-auto lg:w-full"
            >
              <span>Iniciar conversa técnica</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/[0.12] hover:border-white/[0.25] text-[#EDEDEF] text-[13.5px] font-medium transition-colors w-full sm:w-auto lg:w-full"
            >
              <span>Chamar no WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
