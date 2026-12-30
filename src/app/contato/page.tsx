import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { contact } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Converse diretamente com a engenharia da Vision Solutions sobre software sob encomenda, escopo técnico ou demonstração de sistemas.",
};

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Iniciar projeto sob medida."
        description="Fale diretamente com os engenheiros responsáveis pelo desenho, arquitetura e código dos sistemas."
        backHref="/"
      />

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-editorial grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#111114]">
                Canais diretos
              </h2>

              <ul className="divide-y divide-[#111114]/[0.09] border-t border-b border-[#111114]/[0.09]">
                <li className="py-4 flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#274060]" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <span className="block text-[12.5px] text-[#63636D]">E-mail</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[14.5px] font-medium text-[#111114] hover:text-[#274060] break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </li>

                <li className="py-4 flex items-start gap-3">
                  <MessageSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#274060]"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <span className="block text-[12.5px] text-[#63636D]">WhatsApp</span>
                    <a
                      href={contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14.5px] font-medium text-[#111114] hover:text-[#274060]"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </li>

                <li className="py-4 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#274060]" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <span className="block text-[12.5px] text-[#63636D]">Sede</span>
                    <span className="text-[14.5px] font-medium text-[#111114]">
                      {contact.location}
                    </span>
                  </div>
                </li>
              </ul>

              <p className="text-[13.5px] leading-relaxed text-[#52525B]">
                Na primeira conversa avaliamos viabilidade técnica, arquitetura de dados necessária e cronograma realista em etapas.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="surface-card rounded-2xl p-8 text-[14px] text-[#52525B]">
                  Carregando formulário de contato...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
