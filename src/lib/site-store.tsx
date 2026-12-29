"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface FormulaStage {
  id: string;
  number: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  precisionNote: string;
  image: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface PrescriptionInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  formulaType: string;
  notes: string;
  hasAttachment: boolean;
  fileName?: string;
  createdAt: string;
  status: "novo" | "em_analise" | "concluido";
}

export interface SiteContent {
  brandName: string;
  brandTagline: string;
  showLogoPlaceholderFrame: boolean;
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  manifestoQuote: string;
  manifestoAuthor: string;
  stages: FormulaStage[];
  historyEyebrow: string;
  historyTitle: string;
  historyLead: string;
  historyBody1: string;
  historyBody2: string;
  timeline: TimelineItem[];
  contactEmail: string;
  contactPhone: string;
  contactWhatsapp: string;
  contactAddress: string;
  contactHours: string;
  pharmacistResponsible: string;
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: "Viva Fórmula",
  brandTagline: "Farmácia de Manipulação",
  showLogoPlaceholderFrame: true,
  heroEyebrow: "Manipulação de Precisão · Cuidado Individualizado",
  heroTitleLine1: "Cada fórmula nasce",
  heroTitleLine2: "para um único organismo.",
  heroSubtitle:
    "Da leitura cuidadosa da prescrição à conferência final em laboratório monitorado, transformamos ciência farmacêutica em cuidado exato, rastreável e humano.",
  heroCtaPrimary: "Enviar minha receita",
  heroCtaSecondary: "Explorar o processo",
  manifestoQuote:
    "Um medicamento manipulado não é uma cópia em série — é um encontro entre a prescrição clínica, a pureza dos ativos e o rigor silencioso do laboratório.",
  manifestoAuthor: "Diretriz Técnica · Viva Fórmula",
  stages: [
    {
      id: "prescricao",
      number: "01",
      phase: "A Escuta & A Prescrição",
      title: "Interpretação farmacêutica sob medida",
      subtitle: "Antes do primeiro miligrama, existe atenção.",
      description:
        "Cada receita é analisada individualmente por nossa equipe farmacêutica. Avaliamos compatibilidades entre ativos, forma farmacêutica ideal, estabilidade e posologia para garantir segurança absoluta antes de iniciar a produção.",
      metricLabel: "Avaliação Técnica",
      metricValue: "100% Individual",
      precisionNote: "Protocolo de validação posológica e interações",
      image: "/images/hero.jpg",
    },
    {
      id: "ativos",
      number: "02",
      phase: "Seleção & Pesagem",
      title: "Ativos rastreados em balança de precisão",
      subtitle: "Pureza certificada desde a origem.",
      description:
        "Selecionamos matérias-primas de fornecedores qualificados com laudo de análise de cada lote. A pesagem ocorre em cabines monitoradas com balanças analíticas calibradas e registro eletrônico de cada fração.",
      metricLabel: "Precisão Analítica",
      metricValue: "0,001 g",
      precisionNote: "Rastreabilidade completa por código de lote",
      image: "/images/stage-1.jpg",
    },
    {
      id: "manipulacao",
      number: "03",
      phase: "Produção em Laboratório",
      title: "Homogeneização e manipulação controlada",
      subtitle: "Ciência exata em ambiente estéril e calmo.",
      description:
        "Em salas com temperatura, umidade e pressão controladas, os ativos passam por mistura homogênea, encapsulamento ou incorporação em bases dermatológicas de alta absorção — sempre respeitando o tempo físico de cada composto.",
      metricLabel: "Ambiente Monitorado",
      metricValue: "ISO · Controle Contínuo",
      precisionNote: "Procedimento Operacional Padrão (POP) em cada etapa",
      image: "/images/stage-2.jpg",
    },
    {
      id: "entrega",
      number: "04",
      phase: "Conferência & Cuidado",
      title: "Dupla checagem e orientação clara",
      subtitle: "Do laboratório para a sua rotina com transparência.",
      description:
        "Antes de sair da bancada, toda fórmula passa por conferência de peso médio, rotulagem clara e verificação farmacêutica final. O frasco chega protegido contra luz e umidade, acompanhado de orientação simples para o seu dia a dia.",
      metricLabel: "Conferência Final",
      metricValue: "Dupla Checagem",
      precisionNote: "Embalagem fotoprotetora e suporte pós-entrega",
      image: "/images/stage-3.jpg",
    },
  ],
  historyEyebrow: "Nossa História & Filosofia",
  historyTitle: "Onde o rigor laboratorial encontra o tempo humano.",
  historyLead:
    "A Viva Fórmula nasceu de uma inquietação simples: por que a experiência de cuidar da própria saúde muitas vezes parece apressada e impessoal?",
  historyBody1:
    "Criamos um espaço onde a manipulação magistral volta a ser tratada como ofício de alta precisão. Unimos processos laboratoriais modernos, rastreabilidade digital e controle físico-químico rigoroso com um atendimento sereno, claro e próximo de pacientes e prescritores.",
  historyBody2:
    "Acreditamos que confiança se constrói na transparência — na origem de cada ativo, na clareza de cada rótulo e na disponibilidade real de um farmacêutico pronto para tirar dúvidas sempre que você precisar.",
  timeline: [
    {
      year: "Fundação",
      title: "O propósito da personalização real",
      description:
        "Nasce a visão da Viva Fórmula: unir rigor científico, insumos certificados e acolhimento humano em uma farmácia magistral contemporânea.",
    },
    {
      year: "Laboratório",
      title: "Estrutura dedicada e rastreável",
      description:
        "Implementação de cabines de pesagem monitoradas, controle ambiental contínuo e protocolos rigorosos de dupla conferência em todas as fórmulas.",
    },
    {
      year: "Atendimento",
      title: "Integração com médicos e pacientes",
      description:
        "Canal direto para prescritores e jornada digital simplificada para envio de receitas, acompanhamento de produção e orientação farmacêutica.",
    },
    {
      year: "Hoje",
      title: "Ciência limpa para a rotina diária",
      description:
        "Atuamos em dermatologia, nutracêuticos, longevidade e cuidados personalizados, mantendo cada fórmula tão única quanto quem a recebe.",
    },
  ],
  contactEmail: "atendimento@vivaformula.com.br",
  contactPhone: "(11) 3456-7890",
  contactWhatsapp: "(11) 99876-5432",
  contactAddress: "Rua das Palmeiras, 420 · Jardins · São Paulo — SP",
  contactHours: "Seg a Sex: 8h às 19h · Sáb: 8h30 às 13h",
  pharmacistResponsible: "CRF-SP · Farmacêutico Responsável (Editável no Admin)",
};

const STORAGE_KEY_CONTENT = "viva_formula_site_content_v1";
const STORAGE_KEY_INQUIRIES = "viva_formula_inquiries_v1";

const DEFAULT_INQUIRIES: PrescriptionInquiry[] = [
  {
    id: "inq-demo-1",
    name: "Mariana Albuquerque",
    phone: "(11) 98412-3390",
    email: "mariana.albuquerque@exemplo.com",
    formulaType: "Dermatologia Personalizada",
    notes: "Receita da Dra. Camila para sérum antioxidante noturno e cápsulas de fotoproteção oral.",
    hasAttachment: true,
    fileName: "receita_dermato_mariana.pdf",
    createdAt: "Hoje · 14:20",
    status: "novo",
  },
  {
    id: "inq-demo-2",
    name: "Eduardo Vasconcelos",
    phone: "(11) 97109-8821",
    email: "eduardo.v@exemplo.com",
    formulaType: "Nutracêuticos & Longevidade",
    notes: "Gostaria de orçamento para reposição de magnésio quelado + coenzima Q10 conforme prescrição.",
    hasAttachment: true,
    fileName: "prescricao_nutrologo.jpg",
    createdAt: "Ontem · 17:45",
    status: "em_analise",
  },
];

interface SiteContextValue {
  content: SiteContent;
  inquiries: PrescriptionInquiry[];
  isHydrated: boolean;
  updateContent: (partial: Partial<SiteContent>) => void;
  updateStage: (index: number, partial: Partial<FormulaStage>) => void;
  resetContent: () => void;
  addInquiry: (inquiry: Omit<PrescriptionInquiry, "id" | "createdAt" | "status">) => void;
  updateInquiryStatus: (id: string, status: PrescriptionInquiry["status"]) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [inquiries, setInquiries] = useState<PrescriptionInquiry[]>(DEFAULT_INQUIRIES);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedContent = window.localStorage.getItem(STORAGE_KEY_CONTENT);
      if (savedContent) {
        const parsed = JSON.parse(savedContent) as Partial<SiteContent>;
        setContent({ ...DEFAULT_SITE_CONTENT, ...parsed });
      }
      const savedInquiries = window.localStorage.getItem(STORAGE_KEY_INQUIRIES);
      if (savedInquiries) {
        setInquiries(JSON.parse(savedInquiries) as PrescriptionInquiry[]);
      }
    } catch {
      // Fallback safely to defaults if localStorage is unavailable
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const updateContent = (partial: Partial<SiteContent>) => {
    setContent((prev) => {
      const next = { ...prev, ...partial };
      try {
        window.localStorage.setItem(STORAGE_KEY_CONTENT, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateStage = (index: number, partial: Partial<FormulaStage>) => {
    setContent((prev) => {
      const nextStages = prev.stages.map((stage, i) =>
        i === index ? { ...stage, ...partial } : stage
      );
      const next = { ...prev, stages: nextStages };
      try {
        window.localStorage.setItem(STORAGE_KEY_CONTENT, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetContent = () => {
    setContent(DEFAULT_SITE_CONTENT);
    try {
      window.localStorage.removeItem(STORAGE_KEY_CONTENT);
    } catch {}
  };

  const addInquiry = (
    inquiry: Omit<PrescriptionInquiry, "id" | "createdAt" | "status">
  ) => {
    const now = new Date();
    const formatted = `Agora · ${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
    const newItem: PrescriptionInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: formatted,
      status: "novo",
    };
    setInquiries((prev) => {
      const next = [newItem, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateInquiryStatus = (
    id: string,
    status: PrescriptionInquiry["status"]
  ) => {
    setInquiries((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, status } : item
      );
      try {
        window.localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <SiteContext.Provider
      value={{
        content,
        inquiries,
        isHydrated,
        updateContent,
        updateStage,
        resetContent,
        addInquiry,
        updateInquiryStatus,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}
