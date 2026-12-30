"use client";

import { useState } from "react";
import { Calendar, Paperclip, Lock } from "lucide-react";

type ViewMode = "odontograma" | "agenda";

interface ToothNote {
  number: string;
  name: string;
  procedure: string;
  faces: string;
  tone: "normal" | "active" | "done";
}

const TEETH_UPPER = ["18", "17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "26", "27", "28"];
const TEETH_LOWER = ["48", "47", "46", "45", "44", "43", "42", "41", "31", "32", "33", "34", "35", "36", "37", "38"];

const TOOTH_DETAILS: Record<string, ToothNote> = {
  "36": {
    number: "36",
    name: "1º Molar Inferior Esquerdo",
    tone: "active",
    procedure: "Restauração em resina composta Classe II",
    faces: "Oclusal e Mesial",
  },
  "11": {
    number: "11",
    name: "Incisivo Central Superior Direito",
    tone: "done",
    procedure: "Facetamento estético e polimento",
    faces: "Vestibular",
  },
  "46": {
    number: "46",
    name: "1º Molar Inferior Direito",
    tone: "done",
    procedure: "Tratamento endodôntico concluído",
    faces: "Oclusal e Canal",
  },
  "24": {
    number: "24",
    name: "1º Pré-Molar Superior Esquerdo",
    tone: "active",
    procedure: "Avaliação periodontal e profilaxia",
    faces: "Distal",
  },
};

const AGENDA_SLOTS = [
  { time: "08:30", patient: "Mariana Costa", proc: "Restauração Classe II (Dente 36)", chair: "Consultório 01", status: "Na cadeira" },
  { time: "09:30", patient: "Rafael Nogueira", proc: "Profilaxia e Raspagem Supra", chair: "Consultório 02", status: "Confirmada" },
  { time: "10:30", patient: "Camila Ferreira", proc: "Avaliação Endodôntica (Dente 46)", chair: "Consultório 01", status: "Confirmada" },
  { time: "14:00", patient: "Lucas Mendonça", proc: "Documentação e Rx Periapical", chair: "Consultório 02", status: "Agendada" },
];

export function SynDentMockup({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<ViewMode>("odontograma");
  const [selectedTooth, setSelectedTooth] = useState<string>("36");

  const activeNote: ToothNote = TOOTH_DETAILS[selectedTooth] ?? {
    number: selectedTooth,
    name: `Elemento Dentário ${selectedTooth}`,
    tone: "normal",
    procedure: "Sem intercorrência registrada no prontuário",
    faces: "Nenhuma face marcada",
  };

  return (
    <div
      className={`w-full rounded-xl border border-[#111114]/15 bg-[#111114] text-[#F4F4F1] overflow-hidden select-none ${
        compact ? "min-h-[300px]" : "min-h-[340px]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/10 bg-[#18181D]">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/syndent-logo.png"
            alt="SynDent"
            className="w-5 h-5 rounded object-cover shrink-0 border border-white/15"
          />
          <span className="text-[12px] font-medium tracking-[-0.01em] text-[#F4F4F1] truncate">
            SynDent
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 font-technical text-[10px] text-[#C4C4CC]">
            <Lock className="w-2.5 h-2.5" />
            Clínica Odonto São Luís
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#101014] p-0.5 rounded-lg border border-white/10">
          {(
            [
              { id: "odontograma", label: "Odontograma" },
              { id: "agenda", label: "Agenda" },
            ] as const
          ).map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`pressable px-2.5 py-1 rounded-md text-[11px] font-medium ${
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

      <div className={compact ? "flex-1 flex flex-col" : "flex-1 grid grid-cols-1 lg:grid-cols-12"}>
        {!compact && (
          <aside className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-white/10 bg-[#141418] p-3">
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
                      ? "bg-white/[0.08] text-[#F4F4F1] font-medium"
                      : "text-[#8E8E98]"
                  }`}
                >
                  <span className="whitespace-nowrap">{item.label}</span>
                  {item.active && <span className="w-1.5 h-1.5 rounded-full bg-[#9FB8D8] shrink-0" />}
                </div>
              ))}
            </div>

            <div className="pt-3 mt-4 border-t border-white/10 space-y-1 text-[10px] font-technical text-[#8E8E98]">
              <div>Fastify e PostgreSQL 16</div>
              <div>MinIO S3 e BullMQ</div>
            </div>
          </aside>
        )}

        <div className={compact ? "flex-1 p-3.5 min-w-0" : "lg:col-span-9 p-3.5 sm:p-4 min-w-0"}>
          {view === "odontograma" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div>
                  <span className="text-[12px] font-medium text-[#F4F4F1]">
                    Paciente: Mariana Costa
                  </span>
                  <span className="ml-2 font-technical text-[10.5px] text-[#8E8E98]">
                    Prontuário #SY-0412
                  </span>
                </div>
                <span className="text-[11px] text-[#C4C4CC]">
                  Notação FDI (selecione um dente)
                </span>
              </div>

              <div className="space-y-2 rounded-lg border border-white/10 bg-[#15151A] p-2.5 sm:p-3">
                <div className={`grid gap-1 ${compact ? "grid-cols-8" : "grid-cols-8 md:grid-cols-[repeat(16,minmax(0,1fr))]"}`}>
                  {TEETH_UPPER.map((tooth) => {
                    const detail = TOOTH_DETAILS[tooth];
                    const isSelected = selectedTooth === tooth;
                    return (
                      <button
                        key={tooth}
                        type="button"
                        onClick={() => setSelectedTooth(tooth)}
                        className={`pressable py-1.5 rounded border font-technical text-[10px] ${
                          isSelected
                            ? "border-white/80 bg-[#274060] text-[#F4F4F1]"
                            : detail?.tone === "active"
                              ? "border-amber-500/45 bg-amber-500/15 text-amber-200 hover:border-amber-400"
                              : detail?.tone === "done"
                                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400"
                                : "border-white/10 bg-[#1C1C22] text-[#C4C4CC] hover:border-white/30"
                        }`}
                      >
                        {tooth}
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-dashed border-white/10" />

                <div className={`grid gap-1 ${compact ? "grid-cols-8" : "grid-cols-8 md:grid-cols-[repeat(16,minmax(0,1fr))]"}`}>
                  {TEETH_LOWER.map((tooth) => {
                    const detail = TOOTH_DETAILS[tooth];
                    const isSelected = selectedTooth === tooth;
                    return (
                      <button
                        key={tooth}
                        type="button"
                        onClick={() => setSelectedTooth(tooth)}
                        className={`pressable py-1.5 rounded border font-technical text-[10px] ${
                          isSelected
                            ? "border-white/80 bg-[#274060] text-[#F4F4F1]"
                            : detail?.tone === "active"
                              ? "border-amber-500/45 bg-amber-500/15 text-amber-200 hover:border-amber-400"
                              : detail?.tone === "done"
                                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400"
                                : "border-white/10 bg-[#1C1C22] text-[#C4C4CC] hover:border-white/30"
                        }`}
                      >
                        {tooth}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#18181D] p-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-technical text-[11px] font-semibold text-[#F4F4F1]">
                        Dente {activeNote.number}
                      </span>
                      <span className="text-[12px] font-medium text-[#C4C4CC]">
                        {activeNote.name}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#A1A1AA]">
                      {activeNote.procedure} (Faces: {activeNote.faces})
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-white/10 bg-[#111114] font-technical text-[10px] text-[#C4C4CC]">
                      <Paperclip className="w-3 h-3 text-sky-400" />
                      Rx_36.dcm (S3)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-[12px] font-medium text-[#F4F4F1]">
                    Agenda Clínica do Dia
                  </span>
                </div>
                <span className="text-[11px] text-[#8E8E98]">Confirmação via BullMQ</span>
              </div>

              <div className="divide-y divide-white/[0.08] border border-white/10 rounded-lg bg-[#15151A]">
                {AGENDA_SLOTS.map((slot) => (
                  <div
                    key={slot.time + slot.patient}
                    className="px-3 py-2.5 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-technical text-[11px] text-[#F4F4F1] shrink-0">
                        {slot.time}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12px] font-medium text-[#F4F4F1] truncate">
                          {slot.patient}
                        </div>
                        <div className="text-[11px] text-[#8E8E98] truncate">{slot.proc}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                      <span className="font-technical text-[10px] text-[#8E8E98]">
                        {slot.chair}
                      </span>
                      <span className="font-technical text-[10px] px-2 py-0.5 rounded border border-white/10 bg-[#1C1C22] text-[#C4C4CC]">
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
