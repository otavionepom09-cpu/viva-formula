"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, FlaskConical, Cpu } from "lucide-react";
import { useSiteContent } from "@/lib/site-store";

const PILLARS = [
  {
    icon: FlaskConical,
    code: "P-01",
    title: "Pureza Certificada",
    description:
      "Cada matéria-prima entra em estoque exclusivamente com laudo analítico de origem e qualificação de fornecedor.",
  },
  {
    icon: Cpu,
    code: "P-02",
    title: "Rastreabilidade Digital",
    description:
      "Do peso em miligramas ao lote da embalagem, registramos o histórico completo de cada fórmula manipulada.",
  },
  {
    icon: ShieldCheck,
    code: "P-03",
    title: "Protocolo Sem Pressa",
    description:
      "Diálogo transparente entre paciente, prescritor e farmacêutico para que o tratamento funcione na prática.",
  },
];

export default function HistoriaPage() {
  const { content } = useSiteContent();

  return (
    <div className="bg-[#F3F5F4] text-[#0B1412]">
      {/* Hero Suíço da História */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 px-6 md:px-10 swiss-grid border-b border-[#0B1412]/10">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-4xl space-y-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F5C4D]">
              DOC. 04 // {content.historyEyebrow}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-[-0.035em] text-[#0B1412] leading-[1.04]">
              {content.historyTitle}
            </h1>
            <p className="text-lg sm:text-xl text-[#465550] leading-relaxed max-w-3xl">
              {content.historyLead}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="mt-12 relative aspect-[16/8.5] w-full overflow-hidden rounded-2xl border border-[#0B1412]/12 bg-white shadow-[0_28px_65px_-34px_rgba(11,20,18,0.28)]"
          >
            <Image
              src="/images/render-lab.jpg"
              alt="Laboratório minimalista suíço da Viva Fórmula"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded bg-white/90 backdrop-blur-sm px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0B1412]">
              CLEANROOM · AMBIENTE MONITORADO ISO
            </span>
          </motion.div>
        </div>
      </section>

      {/* Manifesto Técnico */}
      <section className="py-16 lg:py-24 px-6 md:px-10 bg-white border-b border-[#0B1412]/10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F5C4D]">
              FILOSOFIA OPERACIONAL
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0B1412] leading-tight">
              Engenharia farmacêutica com escuta real.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] leading-relaxed text-[#465550]">
            <p>{content.historyBody1}</p>
            <p>{content.historyBody2}</p>
          </div>
        </div>
      </section>

      {/* Timeline Suíça */}
      <section className="py-20 lg:py-28 px-6 md:px-10 swiss-grid border-b border-[#0B1412]/10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C47A3B] mb-2">
              LINHA DO TEMPO
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0B1412]">
              A evolução do nosso laboratório.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.timeline.map((item, idx) => (
              <div
                key={item.year + idx}
                className="rounded-xl border border-[#0B1412]/12 bg-white p-6 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-[#0F5C4D]">{item.year}</span>
                  <span className="text-[#52615C]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0B1412]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52615C]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilares + Renders 3D */}
      <section className="py-24 lg:py-28 px-6 md:px-10 bg-white">
        <div className="mx-auto max-w-7xl space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  className="rounded-2xl border border-[#0B1412]/10 bg-[#F3F5F4] p-7 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#C47A3B] tracking-widest">
                      {pillar.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#0F5C4D]" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1412]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52615C]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                src: "/images/render-pipette.jpg",
                caption: "01 // FORMULAÇÃO LÍQUIDA E DERMATOLÓGICA",
              },
              {
                src: "/images/render-spheres.jpg",
                caption: "02 // MICROESFERAS E ATIVOS PADRONIZADOS",
              },
            ].map((photo) => (
              <figure key={photo.src} className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0B1412]/10 bg-[#F3F5F4]">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <figcaption className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52615C]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0B1412] text-white p-10 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 swiss-grid-dark">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#16A085]">
                ATENDIMENTO FARMACÊUTICO
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
                Pronto para manipular sua próxima prescrição com precisão?
              </h2>
            </div>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B1412] hover:bg-[#16A085] hover:text-white transition-colors shrink-0"
            >
              <span>Enviar Receita</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
