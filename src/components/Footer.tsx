"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Lock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSiteContent } from "@/lib/site-store";

export function Footer() {
  const pathname = usePathname();
  const { content } = useSiteContent();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#0B1412] text-white border-t border-white/10 swiss-grid-dark relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              Laboratório magistral guiado por precisão suíça, rastreabilidade
              analítica em tempo real e personalização farmacêutica sob demanda.
            </p>
            <div className="inline-flex items-center gap-2 rounded border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#16A085]">
              <span>{content.pharmacistResponsible}</span>
            </div>
          </div>

          {/* Indexed Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              Índice do Sistema
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#16A085] transition-colors inline-flex items-center gap-2"
                >
                  <span className="font-mono text-[10px] text-white/35">01</span>
                  <span>Início</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#laboratorio-3d"
                  className="hover:text-[#16A085] transition-colors inline-flex items-center gap-2"
                >
                  <span className="font-mono text-[10px] text-white/35">02</span>
                  <span>Construção da Fórmula 3D</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/historia"
                  className="hover:text-[#16A085] transition-colors inline-flex items-center gap-2"
                >
                  <span className="font-mono text-[10px] text-white/35">03</span>
                  <span>História & Laboratório</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="hover:text-[#16A085] transition-colors inline-flex items-center gap-2"
                >
                  <span className="font-mono text-[10px] text-white/35">04</span>
                  <span>Enviar Receita</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#16A085]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              Coordenadas & Atendimento
            </h3>
            <div className="space-y-2 text-sm text-white/72">
              <p>{content.contactAddress}</p>
              <p className="font-mono text-xs text-white/55">
                {content.contactHours}
              </p>
              <p className="pt-2 font-mono text-xs text-[#16A085]">
                {content.contactWhatsapp} · {content.contactPhone}
              </p>
              <p className="font-mono text-xs text-white/50">
                {content.contactEmail}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-white/45">
          <p>© 2026 {content.brandName} · Protótipo Interativo 3D</p>
          <div className="flex items-center gap-6">
            <span>ANVISA RDC 67 · PRECISION LAB</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-white/65 hover:text-[#16A085] transition-colors uppercase tracking-wider"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
