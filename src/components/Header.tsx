"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "/", code: "01", label: "Início" },
  { href: "/#laboratorio-3d", code: "02", label: "Fórmula 3D" },
  { href: "/#conexoes", code: "03", label: "Ecossistema" },
  { href: "/historia", code: "04", label: "História" },
  { href: "/contato", code: "05", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F3F5F4]/88 backdrop-blur-md border-b border-[#0B1412]/10 py-3"
          : "bg-[#F3F5F4]/40 backdrop-blur-sm border-b border-[#0B1412]/6 py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between">
        <Link href="/" aria-label="Viva Fórmula — Página Inicial">
          <BrandLogo variant="dark" compact={scrolled} />
        </Link>

        {/* Swiss Indexed Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.04em] uppercase transition-colors ${
                  isActive
                    ? "text-[#0B1412]"
                    : "text-[#52615C] hover:text-[#0B1412]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#0F5C4D]/70 group-hover:text-[#C47A3B] transition-colors">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Precision Status + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-2 rounded-full border border-[#0B1412]/10 bg-white/80 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A085] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#52615C]">
              LAB · ISO MONITORADO
            </span>
          </div>

          <Link
            href="/contato"
            className="inline-flex items-center gap-2 rounded-md bg-[#0B1412] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-all hover:bg-[#0F5C4D]"
          >
            <span>Enviar Receita</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#16A085]" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0B1412]/15 bg-white/80 text-[#0B1412]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b border-[#0B1412]/10 bg-[#F3F5F4]/98 backdrop-blur-lg px-6 pt-4 pb-6 shadow-xl"
          >
            <nav className="flex flex-col divide-y divide-[#0B1412]/8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between py-3.5 text-sm font-medium text-[#0B1412]"
                >
                  <span className="font-display text-lg">{item.label}</span>
                  <span className="font-mono text-xs text-[#0F5C4D]">
                    {item.code}
                  </span>
                </Link>
              ))}
            </nav>
            <div className="pt-4 flex items-center justify-between gap-4">
              <Link
                href="/contato"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#0B1412] px-5 py-3 font-mono text-xs uppercase tracking-wider text-white"
              >
                <span>Enviar Receita</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#16A085]" />
              </Link>
              <Link
                href="/admin"
                className="font-mono text-xs uppercase tracking-wider text-[#52615C] underline underline-offset-4"
              >
                Admin
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
