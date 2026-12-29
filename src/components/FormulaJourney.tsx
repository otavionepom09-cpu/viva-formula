"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "@/lib/site-store";
import { FlaskConical, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function FormulaJourney() {
  const { content } = useSiteContent();
  const stages = content.stages;

  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setProgressPct(100);
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!pinRef.current || !pathRef.current) return;

      const path = pathRef.current;
      const totalLength = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${stages.length * 760}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            setProgressPct(Math.round(p * 100));
            const idx = Math.min(
              stages.length - 1,
              Math.floor(p * stages.length * 0.999)
            );
            setActiveIndex(idx);
          },
        },
      });

      tl.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        duration: 1,
      });

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [stages.length]);

  const currentStage = stages[activeIndex] ?? stages[0];

  return (
    <section
      id="jornada"
      ref={sectionRef}
      className="relative bg-[#EFECE5]/65 border-y border-[#173027]/10"
    >
      {/* Desktop Pinned Scroll-Storytelling Experience */}
      <div
        ref={pinRef}
        className="hidden lg:flex min-h-screen w-full items-center relative overflow-hidden"
      >
        {/* Subtle decorative background rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-[680px] w-[680px] rounded-full border border-[#173027]/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full border border-[#B47B48]/[0.12]"
        />

        <div className="mx-auto max-w-7xl w-full px-10 py-16">
          {/* Top bar of the pinned stage */}
          <div className="flex items-end justify-between mb-10 pb-6 border-b border-[#173027]/10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5C766A] mb-2">
                A Construção de uma Fórmula
              </p>
              <h2 className="font-editorial text-4xl xl:text-5xl text-[#173027] font-normal leading-tight">
                Da prescrição ao frasco, etapa por etapa.
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#56625C]">
                  Progresso da Manipulação
                </p>
                <p className="font-mono text-sm text-[#173027] font-medium mt-0.5">
                  {progressPct === 100
                    ? "100% · Fórmula Pronta"
                    : `${progressPct}% · Etapa ${currentStage.number}/${stages.length.toString().padStart(2, "0")}`}
                </p>
              </div>
              <div className="h-1.5 w-36 rounded-full bg-[#173027]/10 overflow-hidden">
                <div
                  className="h-full bg-[#B47B48] transition-all duration-150"
                  style={{ width: `${Math.max(8, progressPct)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Main 12-column interactive layout */}
          <div className="grid grid-cols-12 gap-10 items-center">
            {/* Left: Visual Frame transitioning smoothly with scroll */}
            <div className="col-span-6 relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#173027] shadow-[0_24px_60px_-24px_rgba(23,48,39,0.28)]">
                {stages.map((stage, idx) => (
                  <div
                    key={stage.id}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === activeIndex
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={stage.image}
                      alt={`${stage.phase} — ${stage.title}`}
                      fill
                      sizes="(max-width: 1280px) 50vw, 600px"
                      className="object-cover"
                      priority={idx === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#173027]/65 via-transparent to-transparent" />
                  </div>
                ))}

                {/* Floating precision HUD on image */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div className="rounded-xl bg-[#F7F5F0]/92 backdrop-blur-md px-4 py-3 border border-[#173027]/10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C766A]">
                      {currentStage.metricLabel}
                    </p>
                    <p className="font-editorial text-2xl text-[#173027] font-medium leading-tight mt-0.5">
                      {currentStage.metricValue}
                    </p>
                  </div>

                  <div className="rounded-full bg-[#173027]/85 backdrop-blur-md px-3.5 py-2 text-[#F7F5F0] inline-flex items-center gap-2 border border-[#F7F5F0]/15">
                    {activeIndex === stages.length - 1 ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A678]" />
                    ) : (
                      <FlaskConical className="h-3.5 w-3.5 text-[#D4A678]" />
                    )}
                    <span className="font-mono text-[11px] tracking-wider">
                      FASE {currentStage.number}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center: Continuous SVG Molecular Thread */}
            <div className="col-span-1 flex justify-center">
              <svg
                viewBox="0 0 48 420"
                fill="none"
                className="h-[420px] w-12 overflow-visible"
                aria-hidden="true"
              >
                {/* Background faint guide track */}
                <path
                  d="M24 14 C 42 78, 6 142, 24 210 C 42 278, 6 342, 24 406"
                  stroke="rgba(23,48,39,0.14)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Scroll-drawn active amber/forest path */}
                <path
                  ref={pathRef}
                  d="M24 14 C 42 78, 6 142, 24 210 C 42 278, 6 342, 24 406"
                  stroke="#B47B48"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Stage Nodes */}
                {[14, 144, 276, 406].map((cy, idx) => {
                  const reached = idx <= activeIndex;
                  const isCurrent = idx === activeIndex;
                  return (
                    <g key={cy}>
                      {isCurrent && (
                        <circle
                          cx="24"
                          cy={cy}
                          r="11"
                          fill="rgba(180,123,72,0.18)"
                        />
                      )}
                      <circle
                        cx="24"
                        cy={cy}
                        r={isCurrent ? "6" : "4.5"}
                        fill={reached ? "#173027" : "#F7F5F0"}
                        stroke={reached ? "#B47B48" : "rgba(23,48,39,0.28)"}
                        strokeWidth="1.8"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right: Narrative Copy + Clickable Step Index */}
            <div className="col-span-5 flex flex-col justify-between min-h-[420px]">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B47B48] font-medium">
                    Etapa {currentStage.number}
                  </span>
                  <span className="h-[1px] w-8 bg-[#B47B48]/50" />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#5C766A]">
                    {currentStage.phase}
                  </span>
                </div>

                <h3 className="font-editorial text-4xl text-[#173027] font-normal leading-[1.12]">
                  {currentStage.title}
                </h3>

                <p className="font-editorial italic text-xl text-[#5C766A]">
                  {currentStage.subtitle}
                </p>

                <p className="text-[15px] leading-relaxed text-[#46534D]">
                  {currentStage.description}
                </p>

                <div className="pt-2 flex items-center gap-2.5 text-xs font-mono text-[#5C766A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B47B48]" />
                  <span>{currentStage.precisionNote}</span>
                </div>
              </div>

              {/* Compact stage indicators at bottom */}
              <div className="grid grid-cols-4 gap-2 pt-8 border-t border-[#173027]/10">
                {stages.map((stage, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left py-2 px-2.5 rounded-lg transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-[#173027] text-[#F7F5F0]"
                          : "bg-transparent text-[#56625C] hover:bg-[#173027]/5"
                      }`}
                    >
                      <span
                        className={`block font-mono text-[10px] tracking-widest ${
                          isCurrent ? "text-[#D4A678]" : "text-[#5C766A]"
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span className="block text-[11px] font-medium truncate mt-0.5">
                        {stage.id === "prescricao"
                          ? "Prescrição"
                          : stage.id === "ativos"
                            ? "Ativos"
                            : stage.id === "manipulacao"
                              ? "Produção"
                              : stage.id === "entrega"
                                ? "Entrega"
                                : stage.phase.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Editorial Vertical Storytelling */}
      <div className="lg:hidden mx-auto max-w-3xl px-6 py-20">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5C766A] mb-2">
            A Construção de uma Fórmula
          </p>
          <h2 className="font-editorial text-4xl text-[#173027] font-normal leading-tight">
            Da prescrição ao frasco, etapa por etapa.
          </h2>
        </div>

        <div className="relative pl-7 border-l border-[#B47B48]/40 space-y-14">
          {stages.map((stage) => (
            <article key={stage.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full bg-[#173027] ring-4 ring-[#EFECE5]"
              />
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B47B48]">
                  <span>Etapa {stage.number}</span>
                  <span>·</span>
                  <span className="text-[#5C766A]">{stage.phase}</span>
                </div>
                <h3 className="font-editorial text-3xl text-[#173027] leading-tight">
                  {stage.title}
                </h3>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#173027]">
                  <Image
                    src={stage.image}
                    alt={stage.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-sm leading-relaxed text-[#46534D]">
                  {stage.description}
                </p>
                <div className="inline-flex items-center gap-3 rounded-lg bg-[#F7F5F0] px-3.5 py-2 border border-[#173027]/10">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C766A]">
                    {stage.metricLabel}:
                  </span>
                  <span className="font-mono text-xs font-medium text-[#173027]">
                    {stage.metricValue}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
