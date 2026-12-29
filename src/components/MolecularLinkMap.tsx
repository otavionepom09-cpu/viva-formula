"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface EcosystemNode {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  href: string;
  metric: string;
  connectedTo: string[];
}

const NODES: EcosystemNode[] = [
  {
    id: "prescricao",
    code: "N-01",
    title: "Envio de Receita",
    subtitle: "Validação posológica e orçamento transparente com farmacêutico.",
    href: "/contato",
    metric: "RESPOSTA ÁGIL",
    connectedTo: ["ativos", "especialidades"],
  },
  {
    id: "ativos",
    code: "N-02",
    title: "Laboratório 3D",
    subtitle: "Pesagem 0,001g, dispersão de ativos e dupla conferência.",
    href: "/#laboratorio-3d",
    metric: "PRECISÃO ISO",
    connectedTo: ["prescricao", "historia", "especialidades"],
  },
  {
    id: "especialidades",
    code: "N-03",
    title: "Formas & Veículos",
    subtitle: "Cápsulas vegetais, séruns dermatológicos e nutracêuticos.",
    href: "/#especialidades",
    metric: "SOB MEDIDA",
    connectedTo: ["prescricao", "ativos", "historia"],
  },
  {
    id: "historia",
    code: "N-04",
    title: "Nossa História",
    subtitle: "Arquitetura limpa, equipe técnica e protocolos de pureza.",
    href: "/historia",
    metric: "RDC 67 ANVISA",
    connectedTo: ["ativos", "especialidades"],
  },
];

export function MolecularLinkMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isHighlighted = (a: string, b: string) => {
    if (!hoveredId) return false;
    return hoveredId === a || hoveredId === b;
  };

  return (
    <section
      id="conexoes"
      className="py-24 lg:py-32 px-6 md:px-10 bg-white border-b border-[#0B1412]/10 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F5C4D] mb-2">
              SEC. 03 // ARQUITETURA CONECTADA
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0B1412] leading-[1.06]">
              Cada etapa conversa com a próxima.
            </h2>
          </div>
          <p className="text-sm text-[#52615C] max-w-sm leading-relaxed">
            Passe o cursor sobre um módulo para visualizar as ligações do nosso
            fluxo magistral e clique para navegar diretamente.
          </p>
        </div>

        {/* Connected Swiss Diagram */}
        <div className="relative">
          {/* Desktop Connecting SVG Network Behind Cards */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 220"
            fill="none"
            className="hidden lg:block pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-56 z-0"
          >
            {/* Horizontal primary spine */}
            <path
              d="M140 110 C 260 40, 340 180, 460 110"
              stroke={
                isHighlighted("prescricao", "ativos")
                  ? "#C47A3B"
                  : "rgba(11,20,18,0.14)"
              }
              strokeWidth={isHighlighted("prescricao", "ativos") ? 2.5 : 1.2}
              strokeDasharray={
                isHighlighted("prescricao", "ativos") ? "none" : "4 4"
              }
              className="transition-all duration-300"
            />
            <path
              d="M460 110 C 580 40, 620 180, 740 110"
              stroke={
                isHighlighted("ativos", "especialidades")
                  ? "#16A085"
                  : "rgba(11,20,18,0.14)"
              }
              strokeWidth={
                isHighlighted("ativos", "especialidades") ? 2.5 : 1.2
              }
              strokeDasharray={
                isHighlighted("ativos", "especialidades") ? "none" : "4 4"
              }
              className="transition-all duration-300"
            />
            <path
              d="M740 110 C 860 40, 940 180, 1060 110"
              stroke={
                isHighlighted("especialidades", "historia")
                  ? "#0F5C4D"
                  : "rgba(11,20,18,0.14)"
              }
              strokeWidth={
                isHighlighted("especialidades", "historia") ? 2.5 : 1.2
              }
              strokeDasharray={
                isHighlighted("especialidades", "historia") ? "none" : "4 4"
              }
              className="transition-all duration-300"
            />
            {/* Long cross-link arc */}
            <path
              d="M140 110 C 420 215, 780 215, 1060 110"
              stroke={
                hoveredId ? "rgba(15,92,77,0.35)" : "rgba(11,20,18,0.08)"
              }
              strokeWidth="1.2"
              className="transition-all duration-300"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {NODES.map((node) => {
              const isSelf = hoveredId === node.id;
              const isLinked =
                hoveredId !== null && node.connectedTo.includes(hoveredId);
              const isDimmed = hoveredId !== null && !isSelf && !isLinked;

              return (
                <Link
                  key={node.id}
                  href={node.href}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between min-h-[230px] ${
                    isSelf
                      ? "border-[#0F5C4D] bg-[#0B1412] text-white shadow-2xl -translate-y-1.5"
                      : isLinked
                        ? "border-[#16A085]/60 bg-[#F3F5F4] text-[#0B1412] shadow-md"
                        : isDimmed
                          ? "border-[#0B1412]/8 bg-[#F3F5F4]/50 text-[#0B1412]/60"
                          : "border-[#0B1412]/12 bg-[#F3F5F4]/85 text-[#0B1412] hover:border-[#0F5C4D]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] px-2 py-0.5 rounded ${
                          isSelf
                            ? "bg-white/10 text-[#16A085]"
                            : "bg-white text-[#0F5C4D] border border-[#0B1412]/10"
                        }`}
                      >
                        {node.code}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isSelf ? "text-[#16A085]" : "text-[#52615C]"
                        }`}
                      />
                    </div>

                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                      {node.title}
                    </h3>

                    <p
                      className={`text-xs leading-relaxed ${
                        isSelf ? "text-white/75" : "text-[#52615C]"
                      }`}
                    >
                      {node.subtitle}
                    </p>
                  </div>

                  <div
                    className={`pt-4 mt-5 border-t flex items-center justify-between font-mono text-[10px] uppercase tracking-wider ${
                      isSelf
                        ? "border-white/15 text-[#C47A3B]"
                        : "border-[#0B1412]/10 text-[#52615C]"
                    }`}
                  >
                    <span>{node.metric}</span>
                    <span>
                      {isSelf
                        ? "ACESSAR"
                        : isLinked
                          ? "CONECTADO"
                          : "EXPLORAR"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
