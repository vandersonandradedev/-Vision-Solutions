"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { contact } from "@/data/contact";
import { getProductBySlug } from "@/data/saas-products";

export function ContactForm() {
  const searchParams = useSearchParams();
  const interesseSlug = searchParams.get("interesse") ?? "";
  const selectedProduct = interesseSlug ? getProductBySlug(interesseSlug) : undefined;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProduct && !message) {
      setMessage(`Olá! Gostaria de conhecer melhor o ${selectedProduct.name} (${selectedProduct.category}) para nossa operação.`);
    }
  }, [selectedProduct, message]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const subjectBase = selectedProduct
      ? `Interesse em ${selectedProduct.name} — ${company || name}`
      : `Projeto de software — ${company || name}`;
    const subject = encodeURIComponent(subjectBase);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmpresa: ${company || "Não informado"}${
        selectedProduct ? `\nProduto de interesse: ${selectedProduct.name}` : ""
      }\n\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 sm:p-8">
      <div className="mb-6 pb-5 border-b border-white/[0.07] space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[18px] font-medium tracking-[-0.02em] text-[#EDEDEF]">
            Inicie uma conversa técnica
          </h2>
          {selectedProduct && (
            <span className="font-technical text-[11px] px-2.5 py-0.5 rounded border border-[#FF6A3D]/40 bg-[#FF6A3D]/10 text-[#EDEDEF]">
              Produto: {selectedProduct.name}
            </span>
          )}
        </div>
        <p className="text-[13.5px] text-[#A1A1AA]">
          Descreva o contexto da sua empresa para avaliarmos arquitetura, implantação ou demonstração.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-[12.5px] font-medium text-[#EDEDEF]/85">
            Seu nome <span className="text-[#FF6A3D]">*</span>
          </label>
          <input
            id="name"
            required
            placeholder="Como podemos te chamar?"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full rounded-md border border-white/[0.1] bg-[#0A0A0B] px-3.5 py-2.5 text-[14px] text-[#EDEDEF] placeholder:text-[#52525B] outline-none transition-colors focus-visible:border-[#FF6A3D]"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-[12.5px] font-medium text-[#EDEDEF]/85">
            Empresa ou operação
          </label>
          <input
            id="company"
            placeholder="Nome da sua empresa ou projeto"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className="mt-2 w-full rounded-md border border-white/[0.1] bg-[#0A0A0B] px-3.5 py-2.5 text-[14px] text-[#EDEDEF] placeholder:text-[#52525B] outline-none transition-colors focus-visible:border-[#FF6A3D]"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-[12.5px] font-medium text-[#EDEDEF]/85">
            Contexto da operação <span className="text-[#FF6A3D]">*</span>
          </label>
          <textarea
            id="message"
            required
            rows={5}
            placeholder="Conte o fluxo atual, gargalos ou qual produto você deseja testar..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="mt-2 w-full resize-none rounded-md border border-white/[0.1] bg-[#0A0A0B] px-3.5 py-2.5 text-[14px] text-[#EDEDEF] placeholder:text-[#52525B] outline-none transition-colors focus-visible:border-[#FF6A3D]"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#EDEDEF] hover:bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#0A0A0B] transition-colors w-full sm:w-auto"
          >
            <span>Abrir rascunho de e-mail</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="text-[12px] text-[#71717A] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            {submitted
              ? "Cliente de e-mail acionado."
              : "Atendimento direto com engenharia."}
          </span>
        </div>
      </form>
    </div>
  );
}
