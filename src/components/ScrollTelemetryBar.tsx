"use client";

import React, { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", code: "01", label: "Início" },
  { id: "laboratorio-3d", code: "02", label: "Cápsula 3D" },
  { id: "conexoes", code: "03", label: "Conexões" },
  { id: "especialidades", code: "04", label: "Veículos" },
  { id: "rigor", code: "05", label: "Laboratório" },
];

export function ScrollTelemetryBar() {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      setScrollPct(pct);

      let current = "hero";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentSec =
    SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  return (
    <>
      {/* Top 2px Swiss Hairline Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0F5C4D] via-[#16A085] to-[#C47A3B] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Bottom-Right Floating Swiss Section HUD (Ultra-wide only to avoid overlapping controls) */}
      <nav
        aria-label="Navegação rápida por seção"
        className="hidden 2xl:flex fixed bottom-6 right-6 z-40 items-center gap-1 rounded-lg border border-[#0B1412]/14 bg-white/88 backdrop-blur-md p-1.5 shadow-[0_14px_34px_-16px_rgba(11,20,18,0.28)]"
      >
        <span className="px-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0F5C4D] border-r border-[#0B1412]/10">
          {currentSec.code} · {currentSec.label}
        </span>
        <div className="flex items-center gap-1 pl-1">
          {SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                title={`${sec.code} — ${sec.label}`}
                className={`h-6 w-6 rounded flex items-center justify-center font-mono text-[10px] transition-colors ${
                  isActive
                    ? "bg-[#0B1412] text-[#16A085]"
                    : "text-[#52615C] hover:bg-[#F3F5F4] hover:text-[#0B1412]"
                }`}
              >
                {sec.code}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
