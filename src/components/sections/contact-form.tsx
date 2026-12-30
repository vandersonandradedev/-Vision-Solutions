"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/data/contact";
import { getProductBySlug } from "@/data/saas-products";

export function ContactForm() {
  const searchParams = useSearchParams();
  const slugParam = searchParams.get("assunto") ?? searchParams.get("interesse") ?? "";
  const selectedProduct = slugParam ? getProductBySlug(slugParam) : undefined;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(
    selectedProduct ? selectedProduct.name : "Software sob encomenda"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setProjectType(selectedProduct.name);
      setMessage((prev) =>
        prev
          ? prev
          : `Olá! Gostaria de conversar sobre ${selectedProduct.name} (${selectedProduct.category}) ou um projeto sob medida nesta linha.`
      );
    }
  }, [selectedProduct]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const subjectBase = selectedProduct
      ? `${selectedProduct.name} | ${company || name}`
      : `${projectType} | ${company || name}`;

    const subject = encodeURIComponent(subjectBase);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmpresa: ${company || "Não informado"}\nAssunto: ${projectType}\n\n${message}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5 border-b border-[#111114]/[0.09] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#111114]">
            Envie o contexto do projeto
          </h2>
          {selectedProduct && (
            <span className="font-technical rounded-full border border-[#111114]/15 bg-[#F4F4F1] px-3 py-1 text-[11.5px] text-[#274060]">
              Referência: {selectedProduct.name}
            </span>
          )}
        </div>
        <p className="text-[14px] text-[#52525B]">
          Descreva como a equipe trabalha hoje, o gargalo principal ou qual sistema você quer conhecer.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#111114]">
              Seu nome
            </label>
            <input
              id="contact-name"
              required
              placeholder="Como podemos te chamar?"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-lg border border-[#111114]/15 bg-[#F4F4F1]/60 px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#111114] placeholder:text-[#63636D] transition-colors duration-150 focus-visible:border-[#274060]"
            />
          </div>

          <div>
            <label htmlFor="contact-company" className="block text-[13px] font-medium text-[#111114]">
              Empresa (opcional)
            </label>
            <input
              id="contact-company"
              placeholder="Nome da empresa ou operação"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              className="mt-2 w-full rounded-lg border border-[#111114]/15 bg-[#F4F4F1]/60 px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#111114] placeholder:text-[#63636D] transition-colors duration-150 focus-visible:border-[#274060]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-type" className="block text-[13px] font-medium text-[#111114]">
            Frente de interesse
          </label>
          <select
            id="contact-type"
            value={projectType}
            onChange={(event) => setProjectType(event.target.value)}
            className="mt-2 w-full rounded-lg border border-[#111114]/15 bg-[#F4F4F1]/60 px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#111114] transition-colors duration-150 focus-visible:border-[#274060]"
          >
            <option value="Software sob encomenda">Software sob encomenda (ERP ou sistema interno)</option>
            <option value="Integração fiscal e APIs">Motor fiscal SEFAZ ou integrações críticas</option>
            <option value="Modernização de sistema">Substituição de planilhas ou legado</option>
            <option value="TorqueOS">TorqueOS (Oficinas e auto centers)</option>
            <option value="MesaGo">MesaGo (Restaurantes e gastronomia)</option>
            <option value="Emittee">Emittee (Emissão direta NF-e e NFC-e)</option>
            <option value="Retail-OS">Retail-OS (Varejo e lojas)</option>
            <option value="BarberCRM">BarberCRM (Barbearias)</option>
            <option value="SynDent">SynDent (Clínicas odontológicas)</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#111114]">
            Contexto da operação
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            placeholder="Conte os fluxos envolvidos, quantidade de pessoas ou integração fiscal necessária..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="mt-2 w-full resize-none rounded-lg border border-[#111114]/15 bg-[#F4F4F1]/60 px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#111114] placeholder:text-[#63636D] transition-colors duration-150 focus-visible:border-[#274060]"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
          <button type="submit" className="group btn-pill-primary w-full px-6 py-3 sm:w-auto">
            <span>Abrir rascunho de e-mail</span>
            <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
          </button>

          <span className="text-[13px] text-[#63636D]">
            {submitted
              ? "Cliente de e-mail acionado com os dados preenchidos."
              : "Atendimento direto com quem desenvolve."}
          </span>
        </div>
      </form>
    </div>
  );
}
