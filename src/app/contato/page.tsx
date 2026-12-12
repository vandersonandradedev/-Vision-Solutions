import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MessageSquare, MapPin, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { contact } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale diretamente com a engenharia da Vision Solutions para demonstrações ou projetos sob medida.",
};

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        code="05"
        eyebrow="Contato Direto"
        title="Fale diretamente com quem constrói o sistema."
        description="Sem intermediários comerciais: descreva a sua operação para avaliarmos qual produto atende melhor ou desenhar uma arquitetura sob medida."
      />

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-8 text-[14px] text-[#71717A]">
                  Carregando formulário...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 space-y-4">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Canais diretos
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center justify-between p-3.5 rounded-lg border border-white/[0.08] bg-[#0A0A0B] hover:border-white/[0.2] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#FF6A3D] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="font-technical text-[10.5px] text-[#71717A]">
                        E-mail
                      </div>
                      <div className="text-[13.5px] text-[#EDEDEF] truncate">
                        {contact.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#EDEDEF] shrink-0" />
                </a>

                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-lg border border-white/[0.08] bg-[#0A0A0B] hover:border-white/[0.2] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="font-technical text-[10.5px] text-[#71717A]">
                        WhatsApp
                      </div>
                      <div className="text-[13.5px] text-[#EDEDEF] truncate">
                        {contact.phone}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#EDEDEF] shrink-0" />
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-lg border border-white/[0.08] bg-[#0A0A0B]">
                  <MapPin className="w-4 h-4 text-[#A1A1AA] shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-technical text-[10.5px] text-[#71717A]">
                      Base
                    </div>
                    <div className="text-[13.5px] text-[#EDEDEF]">
                      {contact.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 space-y-2">
              <div className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                Atendimento de engenharia
              </div>
              <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
                Cada conversa começa entendendo o fluxo atual da sua empresa, integrações necessárias (SEFAZ, WhatsApp, pagamentos) e aderência aos nossos produtos verticais.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
