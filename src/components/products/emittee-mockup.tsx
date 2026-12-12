"use client";

import React, { useState } from "react";
import { ShieldCheck, FileCode2, AlertTriangle, CheckCircle2, FileCheck2, Cpu } from "lucide-react";

type ViewMode = "documentos" | "diagnostico";

const DOCUMENTS = [
  {
    model: "NF-e 55",
    number: "000.418 · S1",
    dest: "Autopeças Maranhão Ltda",
    key: "2126 1218 4920 3100 0144 5500 1000 0004 1814 9201 8842",
    cstat: "cStat 100 · Autorizada",
    status: "ok" as const,
    value: "R$ 3.420,00",
  },
  {
    model: "NFC-e 65",
    number: "001.904 · S2",
    dest: "Consumidor Final",
    key: "2126 1218 4920 3100 0144 6500 2000 0019 0419 0311 4027",
    cstat: "cStat 100 · Autorizada",
    status: "ok" as const,
    value: "R$ 284,50",
  },
  {
    model: "NF-e 55",
    number: "000.417 · S1",
    dest: "Distribuidora Norte Sul",
    key: "2126 1218 4920 3100 0144 5500 1000 0004 1711 2048 7731",
    cstat: "cStat 539 · Bloqueada no Preflight",
    status: "warn" as const,
    value: "R$ 1.890,00",
  },
  {
    model: "NF-e 55",
    number: "000.416 · S1",
    dest: "Oficina Central São Luís",
    key: "2126 1218 4920 3100 0144 5500 1000 0004 1615 8820 1194",
    cstat: "Reconciliada · Protocolo4",
    status: "info" as const,
    value: "R$ 960,00",
  },
];

export function EmitteeMockup({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<ViewMode>("documentos");

  return (
    <div
      className={`w-full rounded-lg border border-white/[0.08] bg-[#0B0C0E] text-[#EDEDEF] overflow-hidden select-none ${
        compact ? "min-h-[300px]" : "min-h-[340px]"
      }`}
    >
      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/[0.08] bg-[#111114]">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/emittee-logo.jpg"
            alt="Emittee"
            className="w-5 h-5 rounded object-cover shrink-0 border border-white/10"
          />
          <span className="text-[12px] font-medium tracking-[-0.01em] text-[#EDEDEF] truncate">
            Emittee · SEFAZ Direto
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-technical text-[10px] text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            SVRS · mTLS A1 Ativo
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#0A0A0C] p-0.5 rounded-md border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setView("documentos")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              view === "documentos"
                ? "bg-[#1B1D22] text-[#EDEDEF]"
                : "text-[#71717A] hover:text-[#A1A1AA]"
            }`}
          >
            Documentos
          </button>
          <button
            type="button"
            onClick={() => setView("diagnostico")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              view === "diagnostico"
                ? "bg-[#1B1D22] text-[#EDEDEF]"
                : "text-[#71717A] hover:text-[#A1A1AA]"
            }`}
          >
            Diagnóstico IA
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Compact Sidebar */}
        <aside className="hidden md:flex md:col-span-3 flex-col justify-between border-r border-white/[0.07] bg-[#0E0F12] p-3">
          <div className="space-y-1">
            {[
              { label: "Documentos", active: view === "documentos" },
              { label: "Novo XML", active: false },
              { label: "Diagnóstico", active: view === "diagnostico" },
              { label: "Empresas", active: false },
              { label: "Relatórios", active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`px-2.5 py-1.5 rounded text-[11.5px] flex items-center justify-between ${
                  item.active
                    ? "bg-white/[0.07] text-[#EDEDEF] font-medium"
                    : "text-[#71717A]"
                }`}
              >
                <span>{item.label}</span>
                {item.active && <span className="w-1 h-1 rounded-full bg-[#FF6A3D]" />}
              </div>
            ))}
          </div>

          <div className="pt-3 mt-4 border-t border-white/[0.06] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-technical text-[#A1A1AA]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Certificado A1 (.pfx)</span>
            </div>
            <div className="text-[10px] font-technical text-[#71717A]">
              AES-256-GCM · XMLDSig C14N
            </div>
          </div>
        </aside>

        {/* Content Pane */}
        <div className="md:col-span-9 p-3.5 sm:p-4 space-y-3">
          {view === "documentos" ? (
            <>
              {/* Preflight bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-[12px] font-medium text-[#EDEDEF]">
                    Transmissão Direta SEFAZ · v4.00
                  </span>
                </div>
                <span className="font-technical text-[10px] px-2 py-0.5 rounded border border-white/[0.08] bg-[#141519] text-[#A1A1AA]">
                  Preflight Gate: Módulo 11 · CFOP · NCM
                </span>
              </div>

              {/* Document Rows */}
              <div className="divide-y divide-white/[0.06] border border-white/[0.07] rounded-md bg-[#0E0F12]">
                {DOCUMENTS.map((doc) => (
                  <div
                    key={doc.number}
                    className="px-3 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-technical text-[10.5px] px-1.5 py-0.5 rounded bg-white/[0.05] text-[#EDEDEF]">
                          {doc.model}
                        </span>
                        <span className="font-technical text-[11px] text-[#A1A1AA]">
                          {doc.number}
                        </span>
                        <span className="text-[12px] font-medium text-[#EDEDEF] truncate">
                          {doc.dest}
                        </span>
                      </div>
                      <div className="font-technical text-[9.5px] sm:text-[10px] text-[#71717A] truncate">
                        Chave: {doc.key}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 font-technical text-[10px] px-2 py-0.5 rounded border ${
                          doc.status === "ok"
                            ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                            : doc.status === "warn"
                              ? "border-amber-500/25 bg-amber-500/10 text-amber-300"
                              : "border-sky-500/25 bg-sky-500/10 text-sky-300"
                        }`}
                      >
                        {doc.status === "ok" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : doc.status === "warn" ? (
                          <AlertTriangle className="w-3 h-3" />
                        ) : (
                          <FileCode2 className="w-3 h-3" />
                        )}
                        {doc.cstat}
                      </span>
                      <span className="font-technical text-[11px] text-[#EDEDEF]">
                        {doc.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[10.5px] font-technical text-[#71717A] pt-0.5">
                <span>DANFE Code 128C SVG · Exportação ZIP em lote</span>
                <span>Idempotência · 6 papéis RBAC</span>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-[#FF6A3D]" />
                  <span className="text-[12px] font-medium text-[#EDEDEF]">
                    Diagnóstico Fiscal Assistido (Groq + MOC v7.0)
                  </span>
                </div>
                <span className="font-technical text-[10px] px-2 py-0.5 rounded border border-sky-500/25 bg-sky-500/10 text-sky-300">
                  llama-3.3-70b · JSON Schema
                </span>
              </div>

              <div className="rounded-md border border-amber-500/25 bg-amber-500/[0.06] p-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-technical text-[11px] text-amber-300">
                    Preflight Bloqueado · Regra CFOP Interestadual
                  </span>
                  <span className="font-technical text-[10px] text-[#71717A]">
                    Doc #000.417 · CNPJ **.***.***/0001-**
                  </span>
                </div>
                <p className="text-[11.5px] text-[#A1A1AA] leading-relaxed">
                  Operação para UF distinta (destinatário fora do estado) usando CFOP 5102. Transmissão bloqueada antes da SEFAZ para evitar consumo indevido (cStat 656).
                </p>
              </div>

              <div className="rounded-md border border-white/[0.08] bg-[#0E0F12] p-3 space-y-2">
                <div className="font-technical text-[10px] uppercase tracking-wider text-[#71717A]">
                  Ação Recomendada · Fallback Offline (25+ cStats)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded bg-[#141519] border border-white/[0.06]">
                    <span className="block font-technical text-[10px] text-[#71717A]">Campo afetado</span>
                    <span className="font-technical text-[#EDEDEF]">det[0].prod.CFOP</span>
                  </div>
                  <div className="p-2 rounded bg-[#141519] border border-white/[0.06]">
                    <span className="block font-technical text-[10px] text-[#71717A]">Correção sugerida</span>
                    <span className="font-technical text-emerald-300">Alterar 5102 → 6102</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
