"use client";

import { useState } from "react";
import {
  ShieldCheck,
  FileCode2,
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  FilePlus2,
  Building2,
  BarChart3,
  Cpu,
} from "lucide-react";

type ViewMode = "documentos" | "diagnostico";

type DocumentStatus = "ok" | "warn" | "info";

interface FiscalDocument {
  model: string;
  number: string;
  series: string;
  dest: string;
  keyShort: string;
  statusLabel: string;
  status: DocumentStatus;
  value: string;
}

const DOCUMENTS: FiscalDocument[] = [
  {
    model: "NF-e 55",
    number: "000.418",
    series: "Série 1",
    dest: "Autopeças Maranhão Ltda",
    keyShort: "2126 1218 ... 9201 8842",
    statusLabel: "Autorizada (100)",
    status: "ok",
    value: "R$ 3.420,00",
  },
  {
    model: "NFC-e 65",
    number: "001.904",
    series: "Série 2",
    dest: "Consumidor Final",
    keyShort: "2126 1218 ... 0311 4027",
    statusLabel: "Autorizada (100)",
    status: "ok",
    value: "R$ 284,50",
  },
  {
    model: "NF-e 55",
    number: "000.417",
    series: "Série 1",
    dest: "Distribuidora Norte Sul",
    keyShort: "2126 1218 ... 2048 7731",
    statusLabel: "Preflight (539)",
    status: "warn",
    value: "R$ 1.890,00",
  },
  {
    model: "NF-e 55",
    number: "000.416",
    series: "Série 1",
    dest: "Oficina Central São Luís",
    keyShort: "2126 1218 ... 8820 1194",
    statusLabel: "Reconciliada",
    status: "info",
    value: "R$ 960,00",
  },
];

const STATUS_BADGE_CLASSES: Record<DocumentStatus, string> = {
  ok: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  warn: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-300",
};

const SIDEBAR_ITEMS = [
  { label: "Documentos", icon: FileCheck2, target: "documentos" as ViewMode },
  { label: "Novo XML", icon: FilePlus2, target: null },
  { label: "Diagnóstico", icon: Cpu, target: "diagnostico" as ViewMode },
  { label: "Empresas", icon: Building2, target: null },
  { label: "Relatórios", icon: BarChart3, target: null },
];

export function EmitteeMockup({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<ViewMode>("documentos");

  return (
    <div
      className={`w-full rounded-xl border border-[#111114]/15 bg-[#111114] text-[#F4F4F1] overflow-hidden select-none flex flex-col ${
        compact ? "min-h-[340px]" : "min-h-[380px]"
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/[0.08] bg-[#18181D]">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/emittee-logo.jpg"
            alt="Emittee"
            className="w-5 h-5 rounded object-cover shrink-0 border border-white/15"
          />
          <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-[#F4F4F1] whitespace-nowrap">
            Emittee
          </span>
          {!compact && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 font-technical text-[10px] text-[#C4C4CC] whitespace-nowrap">
              SEFAZ SVRS (mTLS A1)
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5 bg-[#101014] p-0.5 rounded-lg border border-white/10 shrink-0">
          {(
            [
              { id: "documentos", label: "Documentos" },
              { id: "diagnostico", label: "Diagnóstico IA" },
            ] as const
          ).map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`pressable px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#274060] text-[#F4F4F1]"
                    : "text-[#A1A1AA] hover:text-[#F4F4F1]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className={compact ? "flex-1 flex flex-col" : "flex-1 grid grid-cols-1 lg:grid-cols-12"}>
        {!compact && (
          <aside className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-white/[0.08] bg-[#141418] p-3">
            <nav className="space-y-1" aria-label="Menu do painel Emittee">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = item.target !== null && view === item.target;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => item.target && setView(item.target)}
                    className={`w-full px-2.5 py-1.5 rounded-md text-[11.5px] flex items-center justify-between transition-colors ${
                      active
                        ? "bg-white/[0.09] text-[#F4F4F1] font-medium"
                        : item.target
                          ? "text-[#8E8E98] hover:text-[#D4D4DC] hover:bg-white/[0.04]"
                          : "text-[#6E6E78] cursor-default"
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-[#9FB8D8] shrink-0" />}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 mt-4 border-t border-white/[0.08] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-technical text-[#C4C4CC] whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Certificado A1 (.pfx)</span>
              </div>
              <div className="text-[10px] font-technical text-[#7E7E88]">
                AES-256-GCM / XMLDSig
              </div>
            </div>
          </aside>
        )}

        <div
          className={`${
            compact ? "flex-1 flex flex-col justify-between p-3.5" : "lg:col-span-9 flex flex-col justify-between p-4 sm:p-5"
          } min-w-0 gap-3`}
        >
          {view === "documentos" ? (
            <>
              <div className="space-y-3 min-w-0">
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileCheck2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="text-[12px] font-medium text-[#F4F4F1] truncate">
                      Transmissão Direta SEFAZ v4.00
                    </span>
                  </div>
                  <span className="font-technical text-[10px] px-2 py-0.5 rounded border border-white/10 bg-[#18181D] text-[#C4C4CC] whitespace-nowrap shrink-0">
                    Preflight: Módulo 11, CFOP e NCM
                  </span>
                </div>

                {/* Compact summary strip matching listed documents */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-white/[0.08] bg-[#16161C] px-2.5 py-2">
                    <div className="text-[10px] text-[#8E8E98]">Autorizadas</div>
                    <div className="font-technical text-[13px] font-semibold text-emerald-300 mt-0.5">
                      2 notas
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#16161C] px-2.5 py-2">
                    <div className="text-[10px] text-[#8E8E98]">Preflight</div>
                    <div className="font-technical text-[13px] font-semibold text-amber-300 mt-0.5">
                      1 bloqueio
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#16161C] px-2.5 py-2">
                    <div className="text-[10px] text-[#8E8E98]">Total listado</div>
                    <div className="font-technical text-[13px] font-semibold text-[#F4F4F1] mt-0.5">
                      R$ 6.554,50
                    </div>
                  </div>
                </div>

                {/* Document Rows */}
                <div className="divide-y divide-white/[0.07] border border-white/[0.09] rounded-lg bg-[#15151A] overflow-hidden">
                  {DOCUMENTS.map((doc) => (
                    <div
                      key={doc.number}
                      className="px-3 py-2.5 space-y-1.5 hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Row Line 1: Model + Number + Value */}
                      <div className="flex items-center justify-between gap-2 min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-technical text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/[0.08] text-[#F4F4F1] whitespace-nowrap shrink-0">
                            {doc.model}
                          </span>
                          <span className="font-technical text-[11px] text-[#D4D4DC] whitespace-nowrap">
                            {doc.number}
                          </span>
                          <span className="font-technical text-[10px] text-[#7E7E88] whitespace-nowrap hidden sm:inline">
                            {doc.series}
                          </span>
                        </div>
                        <span className="font-technical text-[11.5px] font-medium text-[#F4F4F1] whitespace-nowrap shrink-0">
                          {doc.value}
                        </span>
                      </div>

                      {/* Row Line 2: Recipient & Key + Status Pill */}
                      <div className="flex items-center justify-between gap-2 min-w-0">
                        <div className="min-w-0 flex items-baseline gap-2">
                          <span className="text-[12px] font-medium text-[#E4E4E9] truncate">
                            {doc.dest}
                          </span>
                          {!compact && (
                            <span className="hidden sm:inline font-technical text-[10px] text-[#7E7E88] truncate">
                              {doc.keyShort}
                            </span>
                          )}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 font-technical text-[10px] px-2 py-0.5 rounded border whitespace-nowrap shrink-0 ${STATUS_BADGE_CLASSES[doc.status]}`}
                        >
                          {doc.status === "ok" ? (
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                          ) : doc.status === "warn" ? (
                            <AlertTriangle className="w-3 h-3 shrink-0" />
                          ) : (
                            <FileCode2 className="w-3 h-3 shrink-0" />
                          )}
                          <span>{doc.statusLabel}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer line */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#8E8E98] pt-1">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{compact ? "Certificado A1 (.pfx) / XMLDSig" : "DANFE Code 128C SVG e exportação ZIP"}</span>
                </span>
                <span className="font-technical text-[10px] text-[#7E7E88]">
                  Idempotência / 6 perfis RBAC
                </span>
              </div>
            </>
          ) : (
            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 min-w-0">
                  <Cpu className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span className="text-[12px] font-medium text-[#F4F4F1] truncate">
                    Diagnóstico Fiscal Assistido (Groq e MOC v7.0)
                  </span>
                </div>
                <span className="font-technical text-[10px] px-2 py-0.5 rounded border border-sky-500/30 bg-sky-500/10 text-sky-300 whitespace-nowrap shrink-0">
                  llama-3.3-70b
                </span>
              </div>

              <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.08] p-3 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-technical text-[11px] text-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>Preflight bloqueado: CFOP interestadual</span>
                  </span>
                  <span className="font-technical text-[10px] text-[#A1A1AA] whitespace-nowrap">
                    Doc #000.417
                  </span>
                </div>
                <p className="text-[11.5px] text-[#C4C4CC] leading-relaxed">
                  Operação para UF distinta usando CFOP 5102. Transmissão bloqueada antes da SEFAZ para evitar consumo indevido (cStat 656).
                </p>
              </div>

              <div className="rounded-lg border border-white/[0.09] bg-[#15151A] p-3 space-y-2">
                <div className="text-[11px] font-medium text-[#C4C4CC]">
                  Correção sugerida (catálogo com +25 códigos cStat)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 rounded bg-[#1C1C22] border border-white/[0.08]">
                    <span className="block text-[10px] text-[#8E8E98]">Campo afetado</span>
                    <span className="font-technical text-[#F4F4F1]">det[0].prod.CFOP</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#1C1C22] border border-white/[0.08]">
                    <span className="block text-[10px] text-[#8E8E98]">Ação recomendada</span>
                    <span className="font-technical text-emerald-300">
                      Alterar de 5102 para 6102
                    </span>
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
