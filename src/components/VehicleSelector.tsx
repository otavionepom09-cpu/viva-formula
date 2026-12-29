"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

interface VehicleOption {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: string;
  formulaParam: string;
  description: string;
  image: string;
  specs: {
    absorption: string;
    packaging: string;
    highlight: string;
  };
  benefits: string[];
}

const VEHICLES: VehicleOption[] = [
  {
    id: "capsulas",
    code: "V-01",
    name: "Cápsulas Vegetais & Microesferas",
    shortName: "Cápsulas Vegetais",
    category: "Nutracêuticos & Longevidade",
    formulaParam: "Nutracêuticos & Longevidade",
    description:
      "Invólucros vegetais HPMC sem corantes artificiais, ideais para associações de vitaminas, minerais quelados e coenzimas com liberação controlada.",
    image: "/images/render-spheres.jpg",
    specs: {
      absorption: "Liberação gradual / entérica",
      packaging: "Frasco fotoprotetor selado",
      highlight: "Dosagem exata 0,001 g",
    },
    benefits: [
      "Redução do número de cápsulas por dia",
      "Livre de lactose, glúten e corantes",
      "Compatível com ativos sensíveis à umidade",
    ],
  },
  {
    id: "seruns",
    code: "V-02",
    name: "Séruns & Emulsões Dermatológicas",
    shortName: "Séruns & Emulsões",
    category: "Dermatologia Personalizada",
    formulaParam: "Dermatologia Personalizada",
    description:
      "Bases dermocosméticas de toque seco e alta permeação cutânea, formuladas na concentração exata para protocolos de pele sensível ou rejuvenescimento.",
    image: "/images/render-pipette.jpg",
    specs: {
      absorption: "Permeação transdérmica rápida",
      packaging: "Frasco Airless / Vidro Âmbar",
      highlight: "pH fisiológico calibrado",
    },
    benefits: [
      "Textura sob medida para cada tipo de pele",
      "Proteção contra oxidação de ácidos e vitamina C",
      "Sem fragrâncias ou conservantes agressivos",
    ],
  },
  {
    id: "sublingual",
    code: "V-03",
    name: "Gotas Sublinguais & Fitoterapia",
    shortName: "Gotas Sublinguais",
    category: "Fitoterapia Padronizada",
    formulaParam: "Fitoterapia Padronizada",
    description:
      "Soluções concentradas de absorção direta pela mucosa sublingual, permitindo ajustes finos de dose gota a gota com alta biodisponibilidade.",
    image: "/images/render-pipette.jpg",
    specs: {
      absorption: "Absorção sublingual imediata",
      packaging: "Conta-gotas graduado preciso",
      highlight: "Extratos padronizados",
    },
    benefits: [
      "Evita desconforto gástrico",
      "Ideal para sono, foco e modulação de estresse",
      "Titulação de dose fácil no dia a dia",
    ],
  },
  {
    id: "saches",
    code: "V-04",
    name: "Sachês & Pós Solúveis",
    shortName: "Sachês Solúveis",
    category: "Uso Pediátrico / Sênior",
    formulaParam: "Uso Pediátrico / Sênior",
    description:
      "Doses unitárias prontas para diluição em água, perfeitas para ativos de maior volume (como colágeno, creatina ou magnésio) ou para quem evita cápsulas.",
    image: "/images/render-spheres.jpg",
    specs: {
      absorption: "Rápida dispersão aquosa",
      packaging: "Sachê barreira hermética",
      highlight: "Saborização natural leve",
    },
    benefits: [
      "Altas dosagens em uma única tomada",
      "Praticidade para viagens e rotina corrida",
      "Excelente adesão para crianças e idosos",
    ],
  },
];

export function VehicleSelector() {
  const [selectedId, setSelectedId] = useState<string>(VEHICLES[0].id);
  const active = VEHICLES.find((v) => v.id === selectedId) ?? VEHICLES[0];

  return (
    <section
      id="especialidades"
      className="py-24 lg:py-32 px-6 md:px-10 bg-[#F3F5F4] swiss-grid"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F5C4D] mb-2">
              SEC. 04 // FORMAS & VEÍCULOS DE PRECISÃO
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0B1412] leading-[1.06]">
              Escolha o veículo ideal para a sua rotina.
            </h2>
          </div>
          <p className="text-sm text-[#52615C] max-w-sm leading-relaxed">
            Compare nossas apresentações magistrais e envie sua prescrição já
            direcionada para a linha desejada.
          </p>
        </div>

        {/* Interactive Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {VEHICLES.map((v) => {
            const isSelected = v.id === active.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedId(v.id)}
                className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#0B1412] bg-[#0B1412] text-white shadow-lg"
                    : "border-[#0B1412]/12 bg-white/85 text-[#0B1412] hover:border-[#0F5C4D]/50"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-1.5">
                  <span
                    className={
                      isSelected ? "text-[#16A085]" : "text-[#0F5C4D]"
                    }
                  >
                    {v.code}
                  </span>
                  <span
                    className={isSelected ? "text-white/50" : "text-[#52615C]"}
                  >
                    {isSelected ? "ATIVO" : "VER"}
                  </span>
                </div>
                <p className="font-display text-sm sm:text-base font-semibold leading-snug">
                  <span className="sm:hidden">{v.shortName}</span>
                  <span className="hidden sm:inline">{v.name}</span>
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Vehicle Showcase Card */}
        <div className="rounded-2xl border border-[#0B1412]/12 bg-white overflow-hidden shadow-[0_28px_65px_-36px_rgba(11,20,18,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Render Visual */}
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px] bg-[#E7ECEA]">
              <Image
                key={active.image + active.id}
                src={active.image}
                alt={active.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 rounded bg-white/92 backdrop-blur-sm px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0B1412]">
                {active.code} // {active.category}
              </span>
            </div>

            {/* Technical Sheet & CTA */}
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#0B1412]">
                  {active.name}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#465550]">
                  {active.description}
                </p>

                {/* Swiss Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="rounded-lg bg-[#F3F5F4] border border-[#0B1412]/8 p-3">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-[#52615C]">
                      Absorção
                    </p>
                    <p className="text-xs font-medium text-[#0B1412] mt-1">
                      {active.specs.absorption}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F3F5F4] border border-[#0B1412]/8 p-3">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-[#52615C]">
                      Embalagem
                    </p>
                    <p className="text-xs font-medium text-[#0B1412] mt-1">
                      {active.specs.packaging}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F3F5F4] border border-[#0B1412]/8 p-3">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-[#52615C]">
                      Diferencial
                    </p>
                    <p className="text-xs font-medium text-[#0F5C4D] mt-1">
                      {active.specs.highlight}
                    </p>
                  </div>
                </div>

                {/* Benefits */}
                <ul className="space-y-2 pt-2">
                  {active.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2.5 text-sm text-[#465550]"
                    >
                      <Check className="h-4 w-4 text-[#16A085] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#0B1412]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                  VALIDAÇÃO FARMACÊUTICA INCLUSA
                </span>
                <Link
                  href={`/contato?tipo=${encodeURIComponent(active.formulaParam)}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B1412] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#0F5C4D] transition-colors"
                >
                  <span>Solicitar esta forma</span>
                  <ArrowUpRight className="h-4 w-4 text-[#16A085]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
