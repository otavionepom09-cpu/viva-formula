"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  FileText,
  Sparkles,
  BookOpen,
  Inbox,
  Check,
  Database,
} from "lucide-react";
import { useSiteContent, PrescriptionInquiry } from "@/lib/site-store";
import { BrandLogo } from "@/components/BrandLogo";

type AdminTab = "identidade" | "jornada" | "historia_contato" | "receitas";

export default function AdminPage() {
  const {
    content,
    inquiries,
    updateContent,
    updateStage,
    resetContent,
    updateInquiryStatus,
  } = useSiteContent();

  const [activeTab, setActiveTab] = useState<AdminTab>("identidade");
  const [savedToast, setSavedToast] = useState(false);

  const notifySaved = () => {
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  };

  const handleField = <K extends keyof typeof content>(
    key: K,
    value: (typeof content)[K]
  ) => {
    updateContent({ [key]: value });
    notifySaved();
  };

  const statusLabels: Record<PrescriptionInquiry["status"], string> = {
    novo: "Novo",
    em_analise: "Em análise",
    concluido: "Concluído",
  };

  return (
    <div className="min-h-screen bg-[#F3F5F4] text-[#0B1412] swiss-grid">
      <header className="sticky top-0 z-30 border-b border-[#0B1412]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo compact />
            <span className="hidden sm:inline-block h-6 w-[1px] bg-[#0B1412]/15" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F5C4D]">
              ADMIN // GESTÃO SINGLE-USER
            </span>
          </div>

          <div className="flex items-center gap-3">
            {savedToast && (
              <span className="inline-flex items-center gap-1.5 rounded bg-[#0F5C4D]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#0F5C4D]">
                <Check className="h-3.5 w-3.5" />
                Salvo ao vivo
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                resetContent();
                notifySaved();
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#0B1412]/15 bg-white px-3.5 py-2 font-mono text-[11px] text-[#52615C] hover:text-[#0B1412] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restaurar</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-[#0B1412] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-[#0F5C4D] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#16A085]" />
              <span>Ver site</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-2">
          {[
            { id: "identidade", label: "Identidade & Hero", icon: Sparkles },
            { id: "jornada", label: "Etapas 3D", icon: FileText },
            {
              id: "historia_contato",
              label: "História & Contato",
              icon: BookOpen,
            },
            {
              id: "receitas",
              label: `Receitas (${inquiries.length})`,
              icon: Inbox,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#0B1412] text-white"
                    : "bg-white/75 text-[#465550] border border-[#0B1412]/8 hover:border-[#0F5C4D]/40"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-[#16A085]" : "text-[#0F5C4D]"
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <div className="mt-6 rounded-xl border border-[#0B1412]/10 bg-white p-4 space-y-2">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#0F5C4D]">
              <Database className="h-3.5 w-3.5" />
              <span>Pronto para Supabase</span>
            </div>
            <p className="text-xs leading-relaxed text-[#52615C]">
              Edições salvas em tempo real no navegador para demonstração. Na
              entrega final, conectamos direto ao Supabase.
            </p>
          </div>
        </aside>

        <section className="lg:col-span-9 rounded-2xl border border-[#0B1412]/12 bg-white p-7 sm:p-9 space-y-8">
          {activeTab === "identidade" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#0B1412]">
                  Identidade & Capa (Home)
                </h1>
                <p className="text-xs text-[#52615C] mt-1">
                  Edite assinatura, espaço reservado da logo e textos do Hero.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Nome da Farmácia
                  </span>
                  <input
                    type="text"
                    value={content.brandName}
                    onChange={(e) => handleField("brandName", e.target.value)}
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Subtítulo da Marca
                  </span>
                  <input
                    type="text"
                    value={content.brandTagline}
                    onChange={(e) =>
                      handleField("brandTagline", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>
              </div>

              <label className="flex items-center justify-between rounded-xl border border-[#0B1412]/10 bg-[#F3F5F4] px-5 py-4 cursor-pointer">
                <div>
                  <span className="block text-sm font-medium text-[#0B1412]">
                    Mostrar retículo “espaço reservado para logo”
                  </span>
                  <span className="block text-xs text-[#52615C]">
                    Exibe a marcação pontilhada “logo” ao lado do nome Viva
                    Fórmula enquanto a logo oficial não é inserida.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={content.showLogoPlaceholderFrame}
                  onChange={(e) =>
                    handleField("showLogoPlaceholderFrame", e.target.checked)
                  }
                  className="h-5 w-5 accent-[#0F5C4D]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#0B1412]/10">
                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Título Hero — Parte 1
                  </span>
                  <input
                    type="text"
                    value={content.heroTitleLine1}
                    onChange={(e) =>
                      handleField("heroTitleLine1", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Título Hero — Destaque Esmeralda
                  </span>
                  <input
                    type="text"
                    value={content.heroTitleLine2}
                    onChange={(e) =>
                      handleField("heroTitleLine2", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>
              </div>

              <label className="space-y-1.5 block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                  Subtítulo do Hero
                </span>
                <textarea
                  rows={3}
                  value={content.heroSubtitle}
                  onChange={(e) => handleField("heroSubtitle", e.target.value)}
                  className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                />
              </label>
            </div>
          )}

          {activeTab === "jornada" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#0B1412]">
                  Etapas da Simulação 3D
                </h1>
                <p className="text-xs text-[#52615C] mt-1">
                  Edite os textos sincronizados com a abertura da cápsula 3D no
                  scroll.
                </p>
              </div>

              <div className="space-y-4">
                {content.stages.map((stage, idx) => (
                  <div
                    key={stage.id}
                    className="rounded-xl border border-[#0B1412]/10 bg-[#F3F5F4] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#C47A3B]">
                        ETAPA {stage.number} · {stage.phase}
                      </span>
                      <span className="text-[#0F5C4D]">{stage.metricValue}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={stage.title}
                        onChange={(e) => {
                          updateStage(idx, { title: e.target.value });
                          notifySaved();
                        }}
                        className="rounded-lg border border-[#0B1412]/12 bg-white px-3.5 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={stage.metricValue}
                        onChange={(e) => {
                          updateStage(idx, { metricValue: e.target.value });
                          notifySaved();
                        }}
                        className="rounded-lg border border-[#0B1412]/12 bg-white px-3.5 py-2 text-sm font-mono"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={stage.description}
                      onChange={(e) => {
                        updateStage(idx, { description: e.target.value });
                        notifySaved();
                      }}
                      className="w-full rounded-lg border border-[#0B1412]/12 bg-white px-3.5 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "historia_contato" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#0B1412]">
                  História & Dados de Contato
                </h1>
                <p className="text-xs text-[#52615C] mt-1">
                  Atualize os canais exibidos em todo o site.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    WhatsApp
                  </span>
                  <input
                    type="text"
                    value={content.contactWhatsapp}
                    onChange={(e) =>
                      handleField("contactWhatsapp", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    E-mail
                  </span>
                  <input
                    type="email"
                    value={content.contactEmail}
                    onChange={(e) =>
                      handleField("contactEmail", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>

                <label className="space-y-1.5 block sm:col-span-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Endereço
                  </span>
                  <input
                    type="text"
                    value={content.contactAddress}
                    onChange={(e) =>
                      handleField("contactAddress", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Horários
                  </span>
                  <input
                    type="text"
                    value={content.contactHours}
                    onChange={(e) =>
                      handleField("contactHours", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52615C]">
                    Farmacêutico / CRF
                  </span>
                  <input
                    type="text"
                    value={content.pharmacistResponsible}
                    onChange={(e) =>
                      handleField("pharmacistResponsible", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-2.5 text-sm"
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === "receitas" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#0B1412]">
                  Receitas Recebidas
                </h1>
                <p className="text-xs text-[#52615C] mt-1">
                  Solicitações enviadas pela página Contato.
                </p>
              </div>

              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-xl border border-[#0B1412]/12 bg-[#F3F5F4] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-medium text-[#0B1412]">{inq.name}</p>
                        <p className="font-mono text-[11px] text-[#52615C]">
                          {inq.phone} · {inq.formulaType} · {inq.createdAt}
                        </p>
                      </div>
                      <select
                        value={inq.status}
                        onChange={(e) => {
                          updateInquiryStatus(
                            inq.id,
                            e.target.value as PrescriptionInquiry["status"]
                          );
                          notifySaved();
                        }}
                        className="rounded-md border border-[#0B1412]/20 bg-white px-3 py-1.5 font-mono text-[11px] uppercase text-[#0B1412]"
                      >
                        {(["novo", "em_analise", "concluido"] as const).map(
                          (st) => (
                            <option key={st} value={st}>
                              {statusLabels[st]}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <p className="text-sm text-[#465550]">{inq.notes}</p>
                    {inq.hasAttachment && (
                      <div className="inline-flex items-center gap-2 rounded bg-white border border-[#0B1412]/10 px-3 py-1 font-mono text-[11px] text-[#0F5C4D]">
                        <FileText className="h-3.5 w-3.5" />
                        <span>{inq.fileName ?? "receita_enviada"}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
