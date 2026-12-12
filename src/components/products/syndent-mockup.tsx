"use client";

import React, { useState } from "react";
import { Calendar, Paperclip, Lock } from "lucide-react";

type ViewMode = "odontograma" | "agenda";

interface ToothNote {
  number: string;
  name: string;
  status: string;
  tone: "normal" | "active" | "done";
  procedure: string;
  faces: string;
}

const TEETH_UPPER = ["18", "17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "26", "27", "28"];
const TEETH_LOWER = ["48", "47", "46", "45", "44", "43", "42", "41", "31", "32", "33", "34", "35", "36", "37", "38"];

const TOOTH_DETAILS: Record<string, ToothNote> = {
  "36": {
    number: "36",
    name: "1º Molar Inferior Esquerdo",
    status: "Em tratamento",
    tone: "active",
    procedure: "Restauração em resina composta Classe II",
    faces: "Oclusal · Mesial",
  },
  "11": {
    number: "11",
    name: "Incisivo Central Superior Direito",
    status: "Concluído",
    tone: "done",
    procedure: "Facetamento estético e polimento",
    faces: "Vestibular",
  },
  "46": {
    number: "46",
    name: "1º Molar Inferior Direito",
    status: "Concluído",
    tone: "done",
    procedure: "Tratamento endodôntico concluído",
    faces: "Oclusal · Canal",
  },
  "24": {
    number: "24",
    name: "1º Pré-Molar Superior Esquerdo",
    status: "Em tratamento",
    tone: "active",
    procedure: "Avaliação periodontal e profilaxia",
    faces: "Distal",
  },
};

const AGENDA_SLOTS = [
  { time: "08:30", patient: "Mariana Costa", proc: "Restauração Classe II · Dente 36", chair: "Consultório 01", status: "Em atendimento" },
  { time: "09:30", patient: "Rafael Nogueira", proc: "Profilaxia & Raspagem Supra", chair: "Consultório 02", status: "Confirmada" },
  { time: "10:30", patient: "Camila Ferreira", proc: "Avaliação Endodôntica · Dente 46", chair: "Consultório 01", status: "Confirmada" },
  { time: "14:00", patient: "Lucas Mendonça", proc: "Documentação & Rx Periapical", chair: "Consultório 02", status: "Agendada" },
];

export function SynDentMockup({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<ViewMode>("odontograma");
  const [selectedTooth, setSelectedTooth] = useState<string>("36");

  const activeNote: ToothNote = TOOTH_DETAILS[selectedTooth] ?? {
    number: selectedTooth,
    name: `Elemento Dentário ${selectedTooth}`,
    status: "Hígido",
    tone: "normal",
    procedure: "Sem intercorrência registrada no prontuário",
    faces: "Nenhuma face marcada",
  };

  return (
    <div
      className={`w-full rounded-lg border border-white/[0.08] bg-[#0B0C0E] text-[#EDEDEF] overflow-hidden select-none ${
        compact ? "min-h-[300px]" : "min-h-[340px]"
      }`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/[0.08] bg-[#111114]">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/syndent-logo.png"
            alt="SynDent"
            className="w-5 h-5 rounded object-cover shrink-0 border border-white/10"
          />
          <span className="text-[12px] font-medium tracking-[-0.01em] text-[#EDEDEF] truncate">
            SynDent · Gestão Odontológica
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 font-technical text-[10px] text-amber-300">
            <Lock className="w-2.5 h-2.5" />
            Piloto · tenantId isolado
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#0A0A0C] p-0.5 rounded-md border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setView("odontograma")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              view === "odontograma"
                ? "bg-[#1B1D22] text-[#EDEDEF]"
                : "text-[#71717A] hover:text-[#A1A1AA]"
            }`}
          >
            Odontograma
          </button>
          <button
            type="button"
            onClick={() => setView("agenda")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              view === "agenda"
                ? "bg-[#1B1D22] text-[#EDEDEF]"
                : "text-[#71717A] hover:text-[#A1A1AA]"
            }`}
          >
            Agenda
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Sidebar */}
        <aside className="hidden md:flex md:col-span-3 flex-col justify-between border-r border-white/[0.07] bg-[#0E0F12] p-3">
          <div className="space-y-1">
            {[
              { label: "Agenda", active: view === "agenda" },
              { label: "Odontograma", active: view === "odontograma" },
              { label: "Pacientes", active: false },
              { label: "Prontuário", active: false },
              { label: "Documentos S3", active: false },
              { label: "Financeiro", active: false },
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

          <div className="pt-3 mt-4 border-t border-white/[0.06] space-y-1 text-[10px] font-technical text-[#71717A]">
            <div>Fastify · PostgreSQL 16</div>
            <div>MinIO S3 · BullMQ</div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="md:col-span-9 p-3.5 sm:p-4 space-y-3">
          {view === "odontograma" ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <div>
                  <span className="text-[12px] font-medium text-[#EDEDEF]">
                    Paciente: Mariana Costa
                  </span>
                  <span className="ml-2 font-technical text-[10.5px] text-[#71717A]">
                    Prontuário #SY-0412
                  </span>
                </div>
                <span className="font-technical text-[10px] text-[#A1A1AA]">
                  Notação FDI · Clique em um dente
                </span>
              </div>

              {/* Dental Arch Grid */}
              <div className="space-y-2 rounded-md border border-white/[0.07] bg-[#0E0F12] p-2.5 sm:p-3">
                <div className="grid grid-cols-8 md:grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                  {TEETH_UPPER.map((tooth) => {
                    const detail = TOOTH_DETAILS[tooth];
                    const isSelected = selectedTooth === tooth;
                    return (
                      <button
                        key={tooth}
                        type="button"
                        onClick={() => setSelectedTooth(tooth)}
                        className={`py-1.5 rounded border font-technical text-[10px] transition-colors ${
                          isSelected
                            ? "border-[#FF6A3D] bg-[#FF6A3D]/20 text-[#EDEDEF]"
                            : detail?.tone === "active"
                              ? "border-amber-500/40 bg-amber-500/10 text-amber-200 hover:border-amber-400"
                              : detail?.tone === "done"
                                ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400"
                                : "border-white/[0.08] bg-[#141519] text-[#A1A1AA] hover:border-white/25"
                        }`}
                      >
                        {tooth}
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-dashed border-white/[0.08]" />

                <div className="grid grid-cols-8 md:grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                  {TEETH_LOWER.map((tooth) => {
                    const detail = TOOTH_DETAILS[tooth];
                    const isSelected = selectedTooth === tooth;
                    return (
                      <button
                        key={tooth}
                        type="button"
                        onClick={() => setSelectedTooth(tooth)}
                        className={`py-1.5 rounded border font-technical text-[10px] transition-colors ${
                          isSelected
                            ? "border-[#FF6A3D] bg-[#FF6A3D]/20 text-[#EDEDEF]"
                            : detail?.tone === "active"
                              ? "border-amber-500/40 bg-amber-500/10 text-amber-200 hover:border-amber-400"
                              : detail?.tone === "done"
                                ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400"
                                : "border-white/[0.08] bg-[#141519] text-[#A1A1AA] hover:border-white/25"
                        }`}
                      >
                        {tooth}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Tooth Details */}
              <div className="rounded-md border border-white/[0.08] bg-[#111216] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-technical text-[11px] font-semibold text-[#FF6A3D]">
                      Dente {activeNote.number}
                    </span>
                    <span className="text-[12px] font-medium text-[#EDEDEF]">
                      {activeNote.name}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#A1A1AA]">
                    {activeNote.procedure} · Faces: {activeNote.faces}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-white/[0.08] bg-[#0B0C0E] font-technical text-[10px] text-[#A1A1AA]">
                    <Paperclip className="w-3 h-3 text-sky-400" />
                    Rx_36.dcm (S3)
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-[12px] font-medium text-[#EDEDEF]">
                    Agenda Clínica · Dia Operacional
                  </span>
                </div>
                <span className="font-technical text-[10px] text-[#71717A]">
                  Confirmação assíncrona via BullMQ
                </span>
              </div>

              <div className="divide-y divide-white/[0.06] border border-white/[0.07] rounded-md bg-[#0E0F12]">
                {AGENDA_SLOTS.map((slot) => (
                  <div
                    key={slot.time + slot.patient}
                    className="px-3 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-technical text-[11px] text-[#FF6A3D] shrink-0">
                        {slot.time}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12px] font-medium text-[#EDEDEF] truncate">
                          {slot.patient}
                        </div>
                        <div className="text-[11px] text-[#71717A] truncate">
                          {slot.proc}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                      <span className="font-technical text-[10px] text-[#71717A]">
                        {slot.chair}
                      </span>
                      <span className="font-technical text-[10px] px-2 py-0.5 rounded border border-white/[0.08] bg-[#141519] text-[#A1A1AA]">
                        {slot.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
