"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  Upload,
  CheckCircle2,
  Send,
  FileText,
} from "lucide-react";
import { useSiteContent } from "@/lib/site-store";

const FORMULA_TYPES = [
  "Dermatologia Personalizada",
  "Nutracêuticos & Longevidade",
  "Fitoterapia Padronizada",
  "Uso Pediátrico / Sênior",
  "Outra Prescrição Médica",
];

export default function ContatoPage() {
  const { content, addInquiry } = useSiteContent();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [formulaType, setFormulaType] = useState(FORMULA_TYPES[0]);
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tipo = params.get("tipo");
    if (tipo && FORMULA_TYPES.includes(tipo)) {
      setFormulaType(tipo);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    addInquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || "Não informado",
      formulaType,
      notes: notes.trim() || "Solicitação de orçamento via site.",
      hasAttachment: Boolean(fileName),
      fileName: fileName || undefined,
    });

    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setFileName("");
  };

  return (
    <div className="bg-[#F3F5F4] text-[#0B1412] pt-32 pb-24 lg:pt-40 lg:pb-32 px-6 md:px-10 swiss-grid">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-4 mb-10"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0F5C4D]">
            DOC. 05 // CONTATO & ENVIO DE RECEITA
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-[-0.035em] text-[#0B1412] leading-[1.04]">
            Envie sua prescrição para análise farmacêutica.
          </h1>
          <p className="text-base text-[#465550] leading-relaxed max-w-2xl">
            Retornamos com orçamento transparente, prazo exato de manipulação e
            opções de retirada ou entrega monitorada.
          </p>
        </motion.div>

        {/* 3-Step Swiss Process Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            {
              step: "01",
              title: "Envie a receita",
              desc: "Foto legível ou PDF da prescrição pelo formulário ou WhatsApp.",
            },
            {
              step: "02",
              title: "Análise & orçamento",
              desc: "Farmacêutico valida ativos, veículo ideal e prazo de entrega.",
            },
            {
              step: "03",
              title: "Produção & entrega",
              desc: "Manipulação rastreada com dupla conferência até você.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#0B1412]/10 bg-white/85 px-5 py-4 flex items-start gap-3.5"
            >
              <span className="font-mono text-xs font-medium text-[#0F5C4D] bg-[#F3F5F4] border border-[#0B1412]/10 rounded px-2 py-0.5">
                {item.step}
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-[#0B1412]">
                  {item.title}
                </p>
                <p className="text-xs text-[#52615C] mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0B1412] text-white p-8 sm:p-9 space-y-7 swiss-grid-dark border border-white/10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#16A085] mb-2">
                  CANAIS DIRETOS
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
                  Suporte técnico humano.
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MessageCircle className="h-4 w-4 text-[#16A085] mt-1 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      WhatsApp Farmacêutico
                    </p>
                    <p className="text-white font-medium mt-0.5">
                      {content.contactWhatsapp}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-[#16A085] mt-1 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      Telefone
                    </p>
                    <p className="text-white mt-0.5">{content.contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-[#16A085] mt-1 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      E-mail
                    </p>
                    <p className="text-white mt-0.5">{content.contactEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-white/12">
                  <MapPin className="h-4 w-4 text-[#C47A3B] mt-1 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      Laboratório
                    </p>
                    <p className="text-white/80 mt-0.5 leading-relaxed">
                      {content.contactAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-4 w-4 text-[#C47A3B] mt-1 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      Horário
                    </p>
                    <p className="text-white/80 mt-0.5">
                      {content.contactHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0B1412]/12 bg-white p-6 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F5C4D]">
                PARA PRESCRITORES
              </p>
              <p className="font-display text-xl font-semibold text-[#0B1412]">
                Canal Científico Exclusivo
              </p>
              <p className="text-xs leading-relaxed text-[#52615C]">
                Médicos, dermatologistas e nutricionistas têm acesso direto à
                nossa bancada para validação de veículos e associações.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#0B1412]/12 bg-white p-8 sm:p-10 shadow-[0_24px_60px_-34px_rgba(11,20,18,0.18)]">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="mx-auto h-14 w-14 rounded-xl bg-[#0B1412] text-[#16A085] flex items-center justify-center">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-[#0B1412]">
                    Receita registrada com sucesso.
                  </h2>
                  <p className="text-sm text-[#52615C] max-w-md mx-auto leading-relaxed">
                    Nossa equipe já recebeu sua solicitação. Você pode visualizar
                    este pedido ao vivo no{" "}
                    <a
                      href="/admin"
                      className="text-[#0F5C4D] font-medium underline underline-offset-4"
                    >
                      Painel Administrativo
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-md border border-[#0B1412]/20 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#0B1412] hover:bg-[#F3F5F4] transition-colors cursor-pointer"
                  >
                    Enviar nova receita
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="pb-4 border-b border-[#0B1412]/10">
                    <h2 className="font-display text-2xl font-semibold text-[#0B1412]">
                      Solicitar orçamento de fórmula
                    </h2>
                    <p className="text-xs text-[#52615C] mt-1">
                      Preencha seus dados e anexe a foto ou PDF da prescrição.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="vf-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52615C]"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="vf-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Ana Clara Souza"
                        className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-3 text-sm text-[#0B1412] focus:border-[#0F5C4D] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="vf-phone"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52615C]"
                      >
                        WhatsApp / Telefone *
                      </label>
                      <input
                        id="vf-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-3 text-sm text-[#0B1412] focus:border-[#0F5C4D] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="vf-email"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52615C]"
                      >
                        E-mail
                      </label>
                      <input
                        id="vf-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@exemplo.com"
                        className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-3 text-sm text-[#0B1412] focus:border-[#0F5C4D] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="vf-type"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52615C]"
                      >
                        Linha da Fórmula
                      </label>
                      <select
                        id="vf-type"
                        value={formulaType}
                        onChange={(e) => setFormulaType(e.target.value)}
                        className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-3 text-sm text-[#0B1412] focus:border-[#0F5C4D] focus:bg-white focus:outline-none transition-colors"
                      >
                        {FORMULA_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52615C]">
                      Anexar Receita (Foto ou PDF)
                    </span>
                    <label className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#0B1412]/25 bg-[#F3F5F4] px-6 py-7 text-center cursor-pointer hover:border-[#0F5C4D] hover:bg-[#E7ECEA]/60 transition-colors">
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      {fileName ? (
                        <div className="inline-flex items-center gap-2 text-sm font-medium text-[#0B1412]">
                          <FileText className="h-4 w-4 text-[#0F5C4D]" />
                          <span>{fileName}</span>
                        </div>
                      ) : (
                        <>
                          <Upload className="h-5 w-5 text-[#0F5C4D]" />
                          <span className="text-sm text-[#0B1412] font-medium">
                            Selecionar arquivo da receita
                          </span>
                          <span className="font-mono text-[10px] text-[#52615C]">
                            JPG · PNG · PDF · SIGILO FARMACÊUTICO
                          </span>
                        </>
                      )}
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="vf-notes"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52615C]"
                    >
                      Observações
                    </label>
                    <textarea
                      id="vf-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex.: preferência por cápsula vegetal, entrega ou dúvidas..."
                      className="w-full rounded-lg border border-[#0B1412]/15 bg-[#F3F5F4] px-4 py-3 text-sm text-[#0B1412] focus:border-[#0F5C4D] focus:bg-white focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-md bg-[#0B1412] px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#0F5C4D] transition-colors cursor-pointer"
                  >
                    <span>Enviar para análise farmacêutica</span>
                    <Send className="h-3.5 w-3.5 text-[#16A085]" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
