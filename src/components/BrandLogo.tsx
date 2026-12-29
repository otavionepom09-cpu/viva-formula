"use client";

import React from "react";
import { useSiteContent } from "@/lib/site-store";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * BrandLogo — Identidade Suíça Científica da Viva Fórmula.
 * Mantém um retículo geométrico reservado para inserção futura da logo oficial.
 */
export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const { content } = useSiteContent();
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 group ${className}`}>
      {/* Retículo técnico reservado para a logo oficial */}
      <div
        title="Espaço reservado para a logo oficial da Viva Fórmula"
        className={`relative flex items-center justify-center rounded-md transition-all duration-300 ${
          compact ? "h-8 w-8" : "h-9 w-9"
        } ${
          content.showLogoPlaceholderFrame
            ? isLight
              ? "border border-dashed border-white/35 bg-white/5"
              : "border border-dashed border-[#0B1412]/30 bg-white/70"
            : isLight
              ? "border border-white/20 bg-white/10"
              : "border border-[#0B1412]/15 bg-[#0B1412] text-white"
        }`}
      >
        <span
          className={`font-display text-xs font-semibold tracking-wider ${
            isLight
              ? "text-white"
              : content.showLogoPlaceholderFrame
                ? "text-[#0F5C4D]"
                : "text-white"
          }`}
        >
          VF
        </span>
        {content.showLogoPlaceholderFrame && (
          <span
            aria-hidden="true"
            className={`absolute -bottom-1.5 px-1 text-[6.5px] font-mono uppercase tracking-[0.16em] ${
              isLight
                ? "bg-[#0B1412] text-[#16A085]"
                : "bg-[#F3F5F4] text-[#0F5C4D]"
            }`}
          >
            logo
          </span>
        )}
      </div>

      {/* Assinatura Tipográfica Suíça */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[-0.03em] uppercase ${
            compact ? "text-[15px]" : "text-[17px]"
          } ${isLight ? "text-white" : "text-[#0B1412]"}`}
        >
          {content.brandName}
        </span>
        <span
          className={`mt-1 font-mono text-[9px] uppercase tracking-[0.2em] ${
            isLight ? "text-white/55" : "text-[#52615C]"
          }`}
        >
          {content.brandTagline}
        </span>
      </div>
    </div>
  );
}
