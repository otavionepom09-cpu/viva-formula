"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, ShieldCheck, Microscope } from "lucide-react";
import { useSiteContent } from "@/lib/site-store";
import { Capsule3DScene } from "./Capsule3DScene";
import { SwissFormulaShowcase } from "./SwissFormulaShowcase";
import { MolecularLinkMap } from "./MolecularLinkMap";
import { VehicleSelector } from "./VehicleSelector";
import { ScrollTelemetryBar } from "./ScrollTelemetryBar";

export function HomeClient() {
  const { content } = useSiteContent();

  return (
    <div className="bg-[#F3F5F4] text-[#0B1412]">
      <ScrollTelemetryBar />

      {/* 1. SWISS CLINICAL HERO WITH LIVE 3D CAPSULE */}
      <section
        id="hero"
        className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 swiss-grid overflow-hidden border-b border-[#0B1412]/10"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Top coordinate micro-bar */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-[#0B1412]/10 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#52615C]">
            <span className="inline-flex items-center gap-2 text-[#0F5C4D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A085] shrink-0" />
              <span>{content.heroEyebrow}</span>
            </span>
            <span className="whitespace-nowrap">
              PRECISÃO 0,001G ·{" "}
              <span className="whitespace-nowrap">ANVISA RDC 67</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-7">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="font-display text-5xl sm:text-6xl xl:text-[4.35rem] font-semibold tracking-[-0.035em] text-[#0B1412] leading-[1.02]"
              >
                {content.heroTitleLine1}{" "}
                <span className="text-[#0F5C4D]">
                  {content.heroTitleLine2}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12 }}
                className="text-base sm:text-[17px] leading-relaxed text-[#465550] max-w-xl"
              >
                {content.heroSubtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <Link
                  href="/contato"
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#0B1412] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:bg-[#0F5C4D]"
                >
                  <span>{content.heroCtaPrimary}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#16A085]" />
                </Link>

                <a
                  href="#laboratorio-3d"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0B1412]/18 bg-white/80 px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B1412] transition-colors hover:border-[#0F5C4D]"
                >
                  <span>Abrir cápsula 3D</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#C47A3B]" />
                </a>
              </motion.div>

              {/* Swiss Data Strip */}
              <div className="pt-7 grid grid-cols-3 gap-3 sm:gap-5 border-t border-[#0B1412]/10 max-w-lg">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#0B1412]">
                    0,001g
                  </p>
                  <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-[#52615C] mt-1 leading-snug">
                    Pesagem calibrada
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#0B1412]">
                    100%
                  </p>
                  <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-[#52615C] mt-1 leading-snug">
                    Laudo por lote
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#0F5C4D]">
                    2x
                  </p>
                  <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-[#52615C] mt-1 leading-snug">
                    Dupla conferência
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Hero Viewport */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[400px] sm:h-[500px] w-full rounded-2xl border border-[#0B1412]/12 bg-gradient-to-br from-white via-[#EEF3F1] to-[#E3ECE9] shadow-[0_32px_80px_-40px_rgba(11,20,18,0.3)] overflow-hidden">
                <div className="pointer-events-none absolute top-3.5 inset-x-4 flex items-center justify-between gap-2 z-10 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em]">
                  <span className="text-[#0F5C4D] truncate">
                    <span className="sm:hidden">OBJ. 01 // GIRAR 360°</span>
                    <span className="hidden sm:inline">
                      OBJ. 01 // ARRASTE PARA GIRAR 360°
                    </span>
                  </span>
                  <span className="text-[#52615C] shrink-0">60 FPS · 3D</span>
                </div>

                <Capsule3DScene progress={0.12} preset="longevidade" enableDrag />

                {/* Floating Glass HUD */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 glass-panel rounded-xl px-4 py-3 z-10">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C47A3B]">
                      Fórmula Individualizada
                    </p>
                    <p className="font-display text-sm font-medium text-[#0B1412]">
                      Arraste para inspecionar ou role para abrir a cápsula
                    </p>
                  </div>
                  <a
                    href="#laboratorio-3d"
                    className="shrink-0 h-8 w-8 rounded-md bg-[#0B1412] text-white flex items-center justify-center hover:bg-[#0F5C4D] transition-colors"
                    aria-label="Ir para simulação 3D"
                  >
                    <ArrowDown className="h-4 w-4 text-[#16A085]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 3D CAPSULE SCROLL-STORYTELLING */}
      <SwissFormulaShowcase />

      {/* 3. CONNECTED MOLECULAR LINK MAP */}
      <MolecularLinkMap />

      {/* 4. INTERACTIVE PHARMACEUTICAL VEHICLE SELECTOR */}
      <VehicleSelector />

      {/* 5. DARK SWISS LAB PRECISION BLOCK */}
      <section
        id="rigor"
        className="bg-[#0B1412] text-white py-24 lg:py-32 px-6 md:px-10 swiss-grid-dark"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#16A085]">
              SEC. 05 // CONTROLE & HISTÓRIA
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06]">
              Transparência laboratorial sem caixas-pretas.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-xl">
              {content.manifestoQuote}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-white/12 bg-white/[0.03] p-5 space-y-2">
                <Microscope className="h-5 w-5 text-[#16A085]" />
                <h3 className="font-display text-lg font-medium">
                  Análise Físico-Química
                </h3>
                <p className="text-xs leading-relaxed text-white/60">
                  Verificação de peso médio, pH e pureza documentada em cada
                  lote manipulado.
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/[0.03] p-5 space-y-2">
                <ShieldCheck className="h-5 w-5 text-[#C47A3B]" />
                <h3 className="font-display text-lg font-medium">
                  Farmacêutico Direto
                </h3>
                <p className="text-xs leading-relaxed text-white/60">
                  Canal técnico direto para pacientes e prescritores tirarem
                  dúvidas reais.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/historia"
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B1412] hover:bg-[#16A085] hover:text-white transition-colors"
              >
                <span>Conhecer o laboratório</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white hover:border-[#16A085] transition-colors"
              >
                <span>Enviar receita</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#14221F]">
              <Image
                src="/images/render-lab.jpg"
                alt="Laboratório minimalista suíço de manipulação da Viva Fórmula"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
