"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "@/lib/site-store";
import {
  Capsule3DScene,
  FormulaPresetKey,
} from "@/components/Capsule3DScene";
import { Sparkles, CheckCircle2, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PRESETS: {
  key: FormulaPresetKey;
  code: string;
  label: string;
  actives: string;
  dosage: string;
}[] = [
  {
    key: "longevidade",
    code: "FX-01",
    label: "Longevidade",
    actives: "Magnésio Quelado + CoQ10 + Resveratrol",
    dosage: "420 mg · Liberação Gradual",
  },
  {
    key: "dermato",
    code: "FX-02",
    label: "Dermatologia",
    actives: "Polypodium + Ácido Hialurônico + Silício",
    dosage: "310 mg · Fotoproteção Oral",
  },
  {
    key: "botanica",
    code: "FX-03",
    label: "Botânica Clínica",
    actives: "Ashwagandha KSM-66 + L-Teanina + Melissa",
    dosage: "550 mg · Extrato Padronizado",
  },
];

export function SwissFormulaShowcase() {
  const { content } = useSiteContent();
  const stages = content.stages;

  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [preset, setPreset] = useState<FormulaPresetKey>("longevidade");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!pinRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => `+=${stages.length * 820}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(
            stages.length - 1,
            Math.floor(p * stages.length * 0.999)
          );
          setActiveIndex(idx);
        },
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [stages.length]);

  const currentStage = stages[activeIndex] ?? stages[0];
  const currentPreset =
    PRESETS.find((p) => p.key === preset) ?? PRESETS[0];
  const progressPct = Math.round(progress * 100);

  // Capsule state badge for Swiss telemetry
  const capsuleStateLabel =
    progress < 0.16
      ? "SELADA · ANÁLISE DE PRESCRIÇÃO"
      : progress < 0.55
        ? "ABERTA · DISPERSÃO MOLECULAR DE ATIVOS"
        : progress < 0.84
          ? "HOMOGENEIZAÇÃO · CONTROLE ANALÍTICO"
          : "SELADA · DUPLA CONFERÊNCIA APROVADA";

  return (
    <section
      id="laboratorio-3d"
      className="relative bg-[#F3F5F4] border-y border-[#0B1412]/10 swiss-grid"
    >
      {/* DESKTOP PINNED 3D CAPSULE LAB */}
      <div
        ref={pinRef}
        className="hidden lg:flex min-h-screen w-full items-center relative overflow-hidden"
      >
        <div className="mx-auto max-w-7xl w-full px-10 py-14">
          {/* Swiss Top Telemetry Header */}
          <div className="grid grid-cols-12 items-end pb-6 mb-8 border-b border-[#0B1412]/12">
            <div className="col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F5C4D] mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A085]" />
                <span>SEC. 02 // SIMULAÇÃO 3D DE MANIPULAÇÃO</span>
              </div>
              <h2 className="font-display text-4xl xl:text-[2.75rem] font-semibold tracking-[-0.03em] text-[#0B1412] leading-[1.06]">
                A construção de uma fórmula em tempo real.
              </h2>
            </div>

            <div className="col-span-6 flex flex-col items-end gap-2">
              <div className="inline-flex items-center gap-2 rounded border border-[#0B1412]/12 bg-white/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0B1412]">
                <Layers className="h-3 w-3 text-[#C47A3B]" />
                <span>{capsuleStateLabel}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-[#52615C]">
                  PROGRESSO [{progressPct.toString().padStart(3, "0")}%]
                </span>
                <div className="h-1.5 w-40 bg-[#0B1412]/10 overflow-hidden rounded-full">
                  <div
                    className="h-full bg-[#0F5C4D] transition-all duration-100"
                    style={{ width: `${Math.max(4, progressPct)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 12-Col Swiss 3D Stage */}
          <div className="grid grid-cols-12 gap-8 items-center">
            {/* LEFT 3 COLS: Interactive Formula Preset Switcher + Live Specs */}
            <div className="col-span-3 space-y-5">
              <div className="glass-panel rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52615C]">
                    Complexo Ativo
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#C47A3B]" />
                </div>

                <div className="space-y-2">
                  {PRESETS.map((item) => {
                    const isSelected = item.key === preset;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setPreset(item.key)}
                        className={`w-full text-left rounded-lg border px-3.5 py-2.5 transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#0F5C4D] bg-[#0B1412] text-white"
                            : "border-[#0B1412]/10 bg-white/70 text-[#0B1412] hover:border-[#0F5C4D]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-medium">
                            {item.label}
                          </span>
                          <span
                            className={`font-mono text-[10px] ${
                              isSelected ? "text-[#16A085]" : "text-[#52615C]"
                            }`}
                          >
                            {item.code}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#0B1412]/10 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#0F5C4D]">
                    {currentPreset.dosage}
                  </p>
                  <p className="text-xs text-[#52615C] leading-relaxed">
                    {currentPreset.actives}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#0B1412]/10 bg-white/80 p-4 font-mono text-[10px] space-y-2 text-[#52615C]">
                <div className="flex justify-between">
                  <span>BALANÇA ANALÍTICA</span>
                  <span className="text-[#0B1412] font-medium">0,001 g</span>
                </div>
                <div className="flex justify-between">
                  <span>UMIDADE RELATIVA</span>
                  <span className="text-[#0B1412] font-medium">42,0%</span>
                </div>
                <div className="flex justify-between">
                  <span>TEMPERATURA LAB</span>
                  <span className="text-[#0B1412] font-medium">20,4 °C</span>
                </div>
              </div>
            </div>

            {/* CENTER 5 COLS: LIVE THREE.JS 3D CAPSULE VIEWPORT */}
            <div className="col-span-5 relative">
              <div className="relative h-[500px] w-full rounded-2xl border border-[#0B1412]/10 bg-gradient-to-b from-white/90 via-[#EDF2F0]/60 to-white/80 overflow-hidden shadow-[0_30px_70px_-36px_rgba(11,20,18,0.28)]">
                {/* Swiss Crosshair Corner Marks */}
                <span className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] text-[#0B1412]/40 z-10">
                  + 3D.WEBGL · ARRASTE 360°
                </span>
                <span className="pointer-events-none absolute top-3 right-3 font-mono text-[10px] text-[#0B1412]/40 z-10">
                  CAM.01 // INTERATIVO
                </span>

                {/* Dynamic Swiss Technical Callouts when capsule opens */}
                <div
                  className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 ${
                    progress > 0.22 && progress < 0.78
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                >
                  <div className="absolute top-[17%] right-4 flex items-center gap-2">
                    <span className="h-[1px] w-7 bg-[#0F5C4D]/60" />
                    <div className="rounded bg-white/92 backdrop-blur-sm border border-[#0B1412]/12 px-2.5 py-1 shadow-sm">
                      <p className="font-mono text-[9px] uppercase tracking-wider text-[#0F5C4D]">
                        INVÓLUCRO VEGETAL
                      </p>
                      <p className="font-mono text-[9px] text-[#52615C]">
                        HPMC · Sem corantes
                      </p>
                    </div>
                  </div>

                  <div className="absolute top-1/2 -translate-y-1/2 left-4 flex items-center gap-2">
                    <div className="rounded bg-white/92 backdrop-blur-sm border border-[#C47A3B]/35 px-2.5 py-1 shadow-sm">
                      <p className="font-mono text-[9px] uppercase tracking-wider text-[#C47A3B]">
                        MICROESFERAS ATIVAS
                      </p>
                      <p className="font-mono text-[9px] text-[#0B1412]">
                        Dosagem 0,001 g
                      </p>
                    </div>
                    <span className="h-[1px] w-6 bg-[#C47A3B]/60" />
                  </div>

                  <div className="absolute bottom-[18%] right-4 flex items-center gap-2">
                    <span className="h-[1px] w-7 bg-[#0B1412]/40" />
                    <div className="rounded bg-white/92 backdrop-blur-sm border border-[#0B1412]/12 px-2.5 py-1 shadow-sm">
                      <p className="font-mono text-[9px] uppercase tracking-wider text-[#0B1412]">
                        SELAGEM HERMÉTICA
                      </p>
                      <p className="font-mono text-[9px] text-[#52615C]">
                        Proteção luz & umidade
                      </p>
                    </div>
                  </div>
                </div>

                <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] text-[#0F5C4D] z-10">
                  ARRASTE PARA GIRAR · ROLE PARA ABRIR
                </span>
                <span className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] text-[#0B1412]/40 z-10">
                  {currentPreset.code}
                </span>

                <Capsule3DScene progress={progress} preset={preset} enableDrag />
              </div>
            </div>

            {/* RIGHT 4 COLS: ACTIVE STAGE NARRATIVE & STEP INDEX */}
            <div className="col-span-4 flex flex-col justify-between min-h-[500px]">
              <div className="glass-panel rounded-2xl p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-[#0B1412]/10 pb-4">
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#C47A3B]">
                    ETAPA {currentStage.number} / 04
                  </span>
                  <span className="font-mono text-[11px] text-[#0F5C4D]">
                    {currentStage.metricValue}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52615C]">
                  {currentStage.phase}
                </p>

                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#0B1412] leading-[1.12]">
                  {currentStage.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#465550]">
                  {currentStage.description}
                </p>

                <div className="pt-3 border-t border-[#0B1412]/10 flex items-center gap-2 font-mono text-[11px] text-[#0F5C4D]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{currentStage.precisionNote}</span>
                </div>
              </div>

              {/* 4 Stage Progress Nodes */}
              <div className="grid grid-cols-2 gap-2.5 pt-4">
                {stages.map((st, idx) => {
                  const isCurrent = idx === activeIndex;
                  const shortNames = [
                    "Prescrição",
                    "Ativos 0,001g",
                    "Manipulação",
                    "Conferência",
                  ];
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setProgress((idx + 0.35) / stages.length);
                      }}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                        isCurrent
                          ? "border-[#0B1412] bg-[#0B1412] text-white"
                          : "border-[#0B1412]/10 bg-white/75 text-[#52615C] hover:border-[#0B1412]/30"
                      }`}
                    >
                      <span className="text-xs font-medium">
                        {shortNames[idx] ?? st.phase}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          isCurrent ? "text-[#16A085]" : "text-[#0F5C4D]"
                        }`}
                      >
                        {st.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET INTERACTIVE 3D CAPSULE + STAGES */}
      <div className="lg:hidden mx-auto max-w-3xl px-6 py-16 space-y-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F5C4D] mb-2">
            SEC. 02 // SIMULAÇÃO 3D
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0B1412]">
            A construção de uma fórmula em tempo real.
          </h2>
        </div>

        {/* Interactive Mobile 3D Capsule with Slider */}
        <div className="rounded-2xl border border-[#0B1412]/12 bg-white/85 overflow-hidden">
          <div className="h-[340px] w-full">
            <Capsule3DScene progress={progress} preset={preset} />
          </div>
          <div className="p-5 border-t border-[#0B1412]/10 space-y-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
              <span>Abrir / Fechar Cápsula 3D</span>
              <span className="text-[#0F5C4D]">{progressPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={progressPct}
              onChange={(e) => {
                const v = Number(e.target.value) / 100;
                setProgress(v);
                setActiveIndex(
                  Math.min(stages.length - 1, Math.floor(v * stages.length * 0.999))
                );
              }}
              aria-label="Controlar abertura da cápsula 3D"
              className="w-full accent-[#0F5C4D]"
            />
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setPreset(item.key)}
                  className={`rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    preset === item.key
                      ? "bg-[#0B1412] text-white border-[#0B1412]"
                      : "bg-[#F3F5F4] text-[#0B1412] border-[#0B1412]/12"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {progress > 0.2 && progress < 0.8 && (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#0B1412]/10 font-mono text-[9px] uppercase tracking-wider">
                <div className="rounded bg-[#F3F5F4] p-2">
                  <span className="block text-[#0F5C4D]">Invólucro</span>
                  <span className="text-[#52615C]">Vegetal HPMC</span>
                </div>
                <div className="rounded bg-[#F3F5F4] p-2">
                  <span className="block text-[#C47A3B]">Ativos</span>
                  <span className="text-[#52615C]">0,001 g exato</span>
                </div>
                <div className="rounded bg-[#F3F5F4] p-2">
                  <span className="block text-[#0B1412]">Selagem</span>
                  <span className="text-[#52615C]">Hermética</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {stages.map((st) => (
            <div
              key={st.id}
              className="rounded-xl border border-[#0B1412]/10 bg-white/90 p-5 space-y-2"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#C47A3B]">ETAPA {st.number}</span>
                <span className="text-[#0F5C4D]">{st.metricValue}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#0B1412]">
                {st.title}
              </h3>
              <p className="text-sm text-[#52615C] leading-relaxed">
                {st.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
