/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  Página de vendas "Criação de Sites" (/[lang]/sites) — CONTEÚDO EDITÁVEL
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Tudo o que muda com o negócio mora aqui: contato, preços, prazos, cases,
 *  depoimentos, FAQ e os textos nos 3 idiomas. Nenhum componente precisa ser
 *  tocado para editar a página.
 *
 *  Regra de ouro: NADA inventado. Campo sem dado real fica `null` (ou lista
 *  vazia) com um comentário `TODO:`, e o trecho que depende dele some sozinho.
 *  Procure por "TODO:" neste arquivo para ver tudo o que falta preencher.
 *
 *  Lote promocional (faixa do topo + preço riscado nos planos): a data de fim
 *  é a constante PROMO_ENDS_AT em lib/sales/promo.ts. Passou da data, tudo
 *  volta ao preço cheio sozinho.
 *
 *  Textos com {chaves} recebem valores na hora de renderizar
 *  (ex.: "Resposta em {time}" → "Resposta em até 24h úteis").
 */

import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

// ── 1. Configuração central ──────────────────────────────────────────────────

export const salesConfig = {
  /** WhatsApp só com dígitos, com DDI + DDD. null = botões de WhatsApp ocultos e formulário por e-mail. */
  whatsappNumber: "5548984987760" as string | null,
  /** O mesmo número, no formato que aparece na página. */
  whatsappDisplay: "(48) 98498-7760",
  email: CONTACT.email,
  instagram: { handle: "@ts.builds", url: "https://instagram.com/ts.builds" },
  linkedin: CONTACT.linkedin,
  /** TODO: em quantas horas úteis você responde (ex.: 24). null = a frase não aparece. */
  responseHours: null as number | null,
  /** TODO: dias de ajustes gratuitos depois da entrega (ex.: 30). */
  supportDays: null as number | null,
  /** TODO: quantidade real de sites entregues (ex.: 12). null = o número não aparece. */
  sitesDelivered: null as number | null,
  /** Briefing longo (Google Forms): enviado DEPOIS que o cliente aceita a proposta. */
  briefingFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSdzhXvXm6fQSCDqqKcARkbjAuMkrD7cMFNwCNUtMaP1-2mhtQ/viewform",
  /** Áreas atendidas (JSON-LD e SEO local). type = tipo do Schema.org. */
  areaServed: [
    { type: "City", name: "Palhoça" },
    { type: "City", name: "Florianópolis" },
    { type: "City", name: "São José" },
    { type: "AdministrativeArea", name: "Grande Florianópolis" },
    { type: "Country", name: "Brasil" },
  ],
} as const;

// ── 2. Planos ────────────────────────────────────────────────────────────────
// Preços em reais. "promo" vale até PROMO_ENDS_AT (lib/sales/promo.ts); depois
// os cards mostram só "regular", sozinhos.

export type PlanId = "essencial" | "profissional" | "completo" | "sob-medida";

/** Ids antigos usados pelo pré-preenchimento do formulário de análise (lead-form). */
export type PackageId = "landing" | "site" | "custom";

export interface PlanPrice {
  /** valor à vista da criação */
  total: number;
  /** parcelamento: count x installment */
  count: number;
  installment: number;
}

export interface PlanData {
  id: PlanId;
  /** null = "Sob consulta" */
  price: { regular: PlanPrice; promo: PlanPrice } | null;
  /** mensalidade em reais; null = não se aplica */
  monthly: number | null;
  /** selo "Mais escolhido" */
  featured: boolean;
}

export const plans: PlanData[] = [
  {
    id: "essencial",
    price: { regular: { total: 297, count: 3, installment: 99 }, promo: { total: 237, count: 3, installment: 79 } },
    monthly: 49,
    featured: false,
  },
  {
    id: "profissional",
    price: { regular: { total: 597, count: 3, installment: 199 }, promo: { total: 477, count: 3, installment: 159 } },
    monthly: 69,
    featured: true,
  },
  {
    id: "completo",
    price: { regular: { total: 1196, count: 4, installment: 299 }, promo: { total: 956, count: 4, installment: 239 } },
    monthly: 99,
    featured: false,
  },
  { id: "sob-medida", price: null, monthly: null, featured: false },
];

// ── 3. Cases (portfólio de sites) ────────────────────────────────────────────
// Ordem = ordem na página. Sites/landing pages de cliente primeiro; sistemas depois.

export type CaseId = "isabelly" | "sisced" | "despafacil";

export interface CaseData {
  id: CaseId;
  kind: "site" | "system";
  /** "live": site público (abre em nova aba). "case": página de case no portfólio. */
  link: { type: "live"; url: string } | { type: "case"; slug: string };
  desktop: string;
  /** Print no celular (390×844). null = só o desktop. */
  mobile: string | null;
}

export const cases: CaseData[] = [
  {
    id: "isabelly",
    kind: "site",
    link: { type: "live", url: "https://isaschaffer.github.io/IsabellyEu/" },
    desktop: "/images/sites/isabelly-desktop.png",
    mobile: "/images/sites/isabelly-mobile.png",
  },
  // Sistemas: só a tela de login é pública, então o botão leva ao case no portfólio
  {
    id: "sisced",
    kind: "system",
    link: { type: "case", slug: "sisced" },
    desktop: "/images/projects/sisced-1.png",
    mobile: null,
  },
  {
    id: "despafacil",
    kind: "system",
    link: { type: "case", slug: "despafacil" },
    desktop: "/images/projects/despafacil-1.png",
    mobile: null,
  },
  // TODO: novos sites de cliente entram aqui (no topo da lista), com prints em /public/images/sites/
];

/** Faixa de prova social: nomes REAIS de projetos/clientes. Lista vazia = a faixa some. */
export const proofNames: string[] = ["Isabelly Design", "SisCeD", "DespaFácil"];

// ── 4. Depoimentos ───────────────────────────────────────────────────────────
// APENAS reais e com autorização. Lista vazia = a seção não aparece.
//
// Como coletar (mensagem modelo para clientes antigos):
//   "Oi, [nome]! Tudo bem? Estou montando uma página para apresentar meu
//    trabalho com sites e queria muito incluir sua opinião. Você poderia me
//    mandar 2 ou 3 frases sobre como foi trabalhar comigo e o que mudou depois
//    do site? Se puder, me diga também como prefere ser identificado (nome,
//    profissão) e se posso usar uma foto sua. Obrigado!"

export interface Testimonial {
  name: string;
  role: string;
  /** Texto exatamente como o cliente escreveu (não traduzir). */
  quote: string;
  /** Foto em /public/images/sites/ (opcional). */
  photo?: string;
  /** Site do cliente (opcional). */
  url?: string;
}

export const testimonials: Testimonial[] = [];

// ── 5. Faixas de investimento do formulário ──────────────────────────────────
// TODO: ajuste às suas faixas reais de preço. [mínimo, máximo] em reais; null = aberto.

export const budgetRanges: [number | null, number | null][] = [
  [null, 1500],
  [1500, 3000],
  [3000, 6000],
  [6000, null],
];

// ── 6. Textos (pt, en, es) ───────────────────────────────────────────────────

export type NeedId = "landing" | "site" | "system" | "unsure";
export type DeadlineId = "asap" | "month" | "quarter" | "flexible";
type Cell = "yes" | "no" | "none" | string;

export interface SalesCopy {
  meta: { title: string; description: string; ogEyebrow: string; ogTitle: string };
  nav: { skip: string; home: string; whatsapp: string; quote: string; language: string };
  /** faixa do lote no topo ({date} = fim do lote) */
  promo: { label: string; text: string; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    /** "Quero meu site" → WhatsApp */
    ctaPrimary: string;
    /** "Já tenho site" → formulário de análise gratuita */
    ctaSecondary: string;
    response: string;
    nationwide: string;
    location: string;
    /** alt do print do celular no hero ({name} = case em destaque) */
    mockupMobileAlt: string;
  };
  proof: { label: string; delivered: string };
  problem: { eyebrow: string; title: string; pains: string[]; closing: string };
  solution: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
    /** texto do item "Suporte" quando supportDays está preenchido */
    supportWithDays: string;
  };
  cases: {
    eyebrow: string;
    title: string;
    systemsLabel: string;
    challenge: string;
    solution: string;
    result: string;
    live: string;
    caseStudy: string;
    footnote: string;
    items: Record<
      CaseId,
      { name: string; segment: string; challenge: string; solution: string; result: string | null; alt: string }
    >;
  };
  audience: {
    eyebrow: string;
    title: string;
    text: string;
    groups: { title: string; segments: string[] }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    creation: string;
    value: string;
    /** leitores de tela: "De R$ 297 por R$ 237" */
    was: string;
    now: string;
    promoTag: string;
    installments: string;
    monthly: string;
    onRequest: string;
    featured: string;
    plans: Record<
      PlanId,
      {
        name: string;
        description: string;
        example: string | null;
        includes: string[];
        ideal: string | null;
        cta: string;
      }
    >;
  };
  monthly: { eyebrow: string; title: string; items: string[]; domainQuestion: string; domainAnswer: string };
  comparison: {
    eyebrow: string;
    title: string;
    columns: [string, string, string];
    yes: string;
    no: string;
    rows: { label: string; cells: [Cell, Cell, Cell] }[];
  };
  process: {
    eyebrow: string;
    title: string;
    /** strong em destaque + resto da frase */
    steps: { strong: string; rest: string }[];
    briefing: string;
    briefingCta: string;
  };
  guarantee: { eyebrow: string; title: string; text: string };
  testimonials: { eyebrow: string; title: string; visit: string };
  about: { eyebrow: string; title: string; paragraphs: string[]; photoAlt: string; portfolio: string };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  closing: {
    eyebrow: string;
    title: string;
    text: string;
    whatsappCta: string;
    auditTitle: string;
    auditText: string;
  };
  form: {
    progress: string;
    step1: string;
    step2: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    need: string;
    needs: Record<NeedId, string>;
    hasSite: string;
    yes: string;
    no: string;
    siteUrl: string;
    siteUrlHint: string;
    siteUrlPlaceholder: string;
    business: string;
    businessPlaceholder: string;
    deadline: string;
    deadlines: Record<DeadlineId, string>;
    budget: string;
    budgetUnsure: string;
    budgetUpTo: string;
    budgetBetween: string;
    budgetAbove: string;
    message: string;
    messagePlaceholder: string;
    optional: string;
    package: string;
    removePackage: string;
    consent: string;
    privacy: string;
    next: string;
    back: string;
    submitWhatsapp: string;
    submitEmail: string;
    errors: { name: string; phone: string; need: string; url: string; consent: string };
    successTitle: string;
    /** inserido em {response} quando responseHours está preenchido */
    responseIn: string;
    successWhatsapp: string;
    successEmail: string;
    reopenWhatsapp: string;
    reopenEmail: string;
    emailFallback: string;
    sendError: string;
    restart: string;
    /** rótulos usados na mensagem que chega para você */
    summary: {
      intro: string;
      name: string;
      phone: string;
      need: string;
      package: string;
      business: string;
      site: string;
      audit: string;
      deadline: string;
      budget: string;
      message: string;
      source: string;
      emailSubject: string;
    };
  };
  whatsapp: { generic: string; promo: string; plans: Record<PlanId, string>; floatLabel: string };
  footer: { tagline: string; privacy: string; cookies: string; portfolio: string; rights: string };
  consent: { text: string; accept: string; reject: string; privacy: string };
  privacy: { title: string; updated: string; sections: { title: string; text: string }[]; back: string };
}

const pt: SalesCopy = {
  meta: {
    title: "Criação de Sites e Landing Pages | Theo Stracke",
    description:
      "Criação de sites e landing pages rápidos, bonitos e feitos para vender. Palhoça, Florianópolis e todo o Brasil. Peça seu orçamento grátis.",
    ogEyebrow: "Criação de sites · Palhoça/SC",
    ogTitle: "Sites que trazem clientes, não só um cartão de visita.",
  },
  nav: {
    skip: "Pular para o conteúdo",
    home: "Voltar ao portfólio",
    whatsapp: "WhatsApp",
    quote: "Orçamento grátis",
    language: "Idioma",
  },
  promo: {
    label: "Lote de fim de ano:",
    text: "20% OFF na criação até {date} · só 7 vagas",
    cta: "Garantir minha vaga",
  },
  hero: {
    eyebrow: "Criação de sites · Palhoça/SC",
    title: "Seu site com domínio próprio. Primeira versão em 3 dias úteis.",
    subtitle: "Pra quem vende pelo Instagram e quer parar de depender do Linktree.",
    ctaPrimary: "Quero meu site",
    ctaSecondary: "Já tenho site: quero ver como ele pode vender mais",
    response: "Resposta em até {hours}h úteis",
    nationwide: "Atendo todo o Brasil",
    location: "Palhoça/SC",
    mockupMobileAlt: "Site de {name} aberto no celular",
  },
  proof: { label: "Projetos entregues", delivered: "{count} sites entregues" },
  problem: {
    eyebrow: "O problema",
    title: "Seu cliente te procura no Google. O que ele encontra?",
    pains: [
      "Nada, ou só um Instagram que não mostra o essencial.",
      "Um site lento que demora a abrir no celular, e ele desiste.",
      "Um site com cara de amador que não passa confiança.",
      "Nenhum jeito fácil de te chamar, e ele vai para o concorrente.",
    ],
    closing: "Cada um desses detalhes custa clientes todos os dias. Um site profissional resolve os quatro de uma vez.",
  },
  solution: {
    eyebrow: "O que você recebe",
    title: "Um site profissional que trabalha por você.",
    items: [
      { title: "Abre rápido no celular", text: "A maioria dos seus clientes vai te ver pelo celular." },
      { title: "Aparece no Google", text: "Estrutura de SEO pronta para você ser encontrado." },
      { title: "Botão direto para o seu WhatsApp", text: "O cliente fala com você em um toque." },
      { title: "Design único", text: "Nada de template igual ao do concorrente." },
      {
        title: "Você não precisa entender de tecnologia",
        text: "Eu cuido de domínio, hospedagem e publicação.",
      },
      { title: "Suporte depois da entrega", text: "Continuo por perto para tirar dúvidas e fazer ajustes." },
    ],
    supportWithDays: "{days} dias de ajustes inclusos depois da entrega.",
  },
  cases: {
    eyebrow: "Portfólio",
    title: "Sites que já estão no ar.",
    systemsLabel: "Também desenvolvo sistemas sob medida",
    challenge: "Desafio",
    solution: "O que eu fiz",
    result: "Resultado",
    live: "Ver site no ar",
    caseStudy: "Ver case",
    footnote: "Esta página também foi feita por mim. Ela abre rápido no seu celular?",
    items: {
      isabelly: {
        name: "Isabelly Design",
        segment: "Marketing e design",
        challenge: "Reunir identidade, manifesto, áreas de atuação e trajetória num lugar só, com a cara da marca.",
        solution:
          "Página única com identidade orgânica em verde e creme, tipografia marcante e animações suaves ao rolar.",
        result: null,
        alt: "Página inicial do site da Isabelly Design",
      },
      sisced: {
        name: "SisCeD",
        segment: "Certificados e agendamentos · Rede Vellum",
        challenge: "Modernizar os fluxos internos de agendamentos e certificados digitais da Rede Vellum.",
        solution: "Sistema web feito de ponta a ponta, com gestão de agendamentos e de certificados digitais.",
        result: "Fluxos internos modernizados e menos tempo gasto em tarefas administrativas.",
        alt: "Painel de agendamentos do sistema SisCeD",
      },
      despafacil: {
        name: "DespaFácil",
        segment: "Plataforma de despacho digital",
        challenge: "Digitalizar o despacho com segurança e espaço para crescer.",
        solution: "Plataforma com painel administrativo multifluxo, login seguro e interface responsiva.",
        result: null,
        alt: "Painel administrativo do sistema DespaFácil",
      },
    },
  },
  audience: {
    eyebrow: "Para quem é",
    title: "Feito para quem vive de atender bem.",
    text: "Toque no seu segmento e o orçamento já começa preenchido.",
    groups: [
      { title: "Profissionais liberais", segments: ["Dentista", "Advogado", "Psicólogo", "Arquiteto"] },
      { title: "Criativos", segments: ["Designer", "Fotógrafo", "Artista"] },
      { title: "Serviços e comércio", segments: ["Prestador de serviço", "Pequeno negócio", "Comércio local"] },
      { title: "Lançamentos", segments: ["Lançamento de produto", "Infoproduto"] },
    ],
  },
  pricing: {
    eyebrow: "Planos",
    title: "Escolha o ponto de partida.",
    creation: "Criação",
    value: "Valor",
    was: "De",
    now: "por",
    promoTag: "no lote",
    installments: "ou {count}x {value}",
    monthly: "Mensalidade: {value}",
    onRequest: "Sob consulta",
    featured: "Mais escolhido",
    plans: {
      essencial: {
        name: "Essencial",
        description: "Página única: tudo numa rolagem só.",
        example: "seunegocio.com.br",
        includes: [
          "Design exclusivo",
          "Versão para celular",
          "Botão de WhatsApp",
          "SEO básico",
          "Publicação no seu domínio",
        ],
        ideal: "Ideal pra quem quer sair do Linktree",
        cta: "Quero o Essencial",
      },
      profissional: {
        name: "Profissional",
        description: "Página principal + até 2 páginas internas.",
        example: "+ /servicos, /contato",
        includes: ["Tudo do Essencial", "Formulário de contato", "SEO em cada página"],
        ideal: "Ideal pra quem precisa explicar bem o serviço",
        cta: "Quero o Profissional",
      },
      completo: {
        name: "Completo",
        description: "Página principal + até 5 páginas internas.",
        example: "+ /sobre, /portfolio, /blog…",
        includes: ["Tudo do Profissional", "Blog ou portfólio"],
        ideal: "Ideal pra quem quer ser achado no Google",
        cta: "Quero o Completo",
      },
      "sob-medida": {
        name: "Sob medida",
        description: "Sistemas web, área de cliente com login, integrações, painéis e relatórios.",
        example: null,
        includes: [],
        ideal: null,
        cta: "Falar sobre meu projeto",
      },
    },
  },
  monthly: {
    eyebrow: "Mensalidade",
    title: "O que a mensalidade cobre.",
    items: [
      "Hospedagem rápida e segura",
      "Certificado de segurança (o cadeado no navegador)",
      "Suporte direto comigo pelo WhatsApp",
      "Pequenos ajustes de texto e imagem todo mês",
    ],
    domainQuestion: "E o domínio?",
    domainAnswer: "O primeiro ano do seu .com.br é por minha conta. Depois, você renova direto no registro.br, por cerca de R$ 40 por ano.",
  },
  comparison: {
    eyebrow: "Por que comigo",
    title: "Compare antes de decidir.",
    columns: ["Construtor de sites (sozinho)", "Agência grande", "Comigo"],
    yes: "Sim",
    no: "Não",
    rows: [
      { label: "Design exclusivo", cells: ["no", "yes", "yes"] },
      { label: "Velocidade no celular", cells: ["Geralmente lento", "Varia", "Otimizado"] },
      { label: "Você fala direto com quem faz", cells: ["none", "no", "yes"] },
      { label: "O que você paga", cells: ["Plano mensal + horas suas montando", "Alto", "Valor fechado + mensalidade com suporte"] },
      { label: "Seu tempo gasto", cells: ["Muito", "Pouco", "Pouco"] },
    ],
  },
  process: {
    eyebrow: "Como funciona",
    title: "Do primeiro oi ao site no ar.",
    steps: [
      { strong: "Você me chama no WhatsApp.", rest: "" },
      { strong: "Briefing rápido", rest: " sobre o seu negócio." },
      {
        strong: "Em 3 dias úteis",
        rest: ", a primeira versão (contando a partir do briefing finalizado, com textos e imagens em mãos).",
      },
      { strong: "Ajustes e site no ar", rest: " com o seu domínio." },
    ],
    briefing: "Já fechou comigo?",
    briefingCta: "Preencher o briefing",
  },
  guarantee: {
    eyebrow: "Sem risco",
    title: "Revisões até você aprovar o layout.",
    text: "Nada vai para o ar sem o seu sim. Ajustamos o design juntos até ficar do jeito que você imaginou.",
  },
  testimonials: { eyebrow: "Depoimentos", title: "Quem já tem site comigo.", visit: "Ver site" },
  about: {
    eyebrow: "Quem vai fazer o seu site",
    title: "Prazer, Theo.",
    paragraphs: [
      "Sou desenvolvedor em Palhoça/SC, formado em Análise e Desenvolvimento de Sistemas pelo Senac.",
      "Gosto de ver um negócio pequeno ganhar presença de empresa grande na internet, e é isso que faço: sites rápidos, bonitos e pensados para gerar contato.",
      "Você fala direto comigo, do primeiro contato à publicação. Sem intermediários, sem telefone sem fio.",
    ],
    photoAlt: "Foto de Theo Stracke, desenvolvedor de sites",
    portfolio: "Ver meu portfólio completo",
  },
  faq: {
    eyebrow: "Dúvidas frequentes",
    title: "Perguntas que todo mundo faz.",
    items: [
      {
        q: "Quanto custa um site?",
        a: "Depende do número de páginas, das funcionalidades e de quanto conteúdo precisa ser criado. Os pacotes acima mostram o ponto de partida; depois de uma conversa rápida, envio uma proposta com valor fechado.",
      },
      {
        q: "Em quanto tempo fica pronto?",
        a: "Uma landing page fica pronta mais rápido que um site com várias páginas. O prazo exato vai na proposta e só começa a contar quando eu tenho os textos e imagens de que preciso.",
      },
      {
        q: "Preciso ter domínio e hospedagem? Quanto custa por mês?",
        a: "Não precisa ter nada antes. Eu te ajudo a registrar o domínio (o endereço do site) e cuido da hospedagem, que já vem na mensalidade do seu plano (veja acima o que ela cobre).",
      },
      {
        q: "Vou conseguir editar o site depois?",
        a: "Depende do que você quer mudar com frequência. Se for preciso, deixo um jeito simples de editar textos e imagens; se as mudanças forem raras, eu mesmo faço. Isso fica definido na proposta.",
      },
      {
        q: "E se eu não gostar do layout?",
        a: "Você aprova o layout antes de eu começar a programar, e eu faço revisões até você aprovar.",
      },
      {
        q: "Meu site vai aparecer no Google?",
        a: "O site sai com a estrutura de SEO pronta: títulos, descrições, velocidade e configuração para o Google encontrar suas páginas. A posição nas buscas depende também da concorrência e do conteúdo, mas a base fica certa desde o primeiro dia.",
      },
      {
        q: "Funciona bem no celular?",
        a: "Sim. Eu desenho pensando primeiro no celular, porque é por ele que a maioria dos seus clientes vai chegar.",
      },
      {
        q: "Como funciona o pagamento?",
        a: "As condições de pagamento ficam claras na proposta, antes de qualquer trabalho começar.",
      },
      {
        q: "Você faz manutenção depois?",
        a: "Sim. Depois da entrega continuo disponível para ajustes, atualizações e novas páginas.",
      },
      {
        q: "Já tenho um site. Você refaz ou melhora?",
        a: "Os dois. Primeiro eu te mostro, de graça, como o seu site pode apresentar melhor o seu trabalho. Aí você decide se vale ajustar ou refazer.",
      },
    ],
  },
  closing: {
    eyebrow: "Orçamento grátis",
    title: "Bora começar 2027 com site?",
    text: "Me chama no WhatsApp. Te respondo pessoalmente, sem robô.",
    whatsappCta: "Chamar no WhatsApp",
    auditTitle: "Já tem site? Veja como ele pode vender mais.",
    auditText: "Marque que já tem site e cole o endereço: eu te mostro, de graça, como ele pode fazer o cliente entender o seu valor só de olhar.",
  },
  form: {
    progress: "Etapa {step} de 2",
    step1: "Sobre você",
    step2: "Sobre o projeto",
    name: "Seu nome",
    namePlaceholder: "Como posso te chamar?",
    phone: "Seu WhatsApp",
    phonePlaceholder: "(48) 99999-9999",
    need: "O que você precisa?",
    needs: { landing: "Landing page", site: "Site profissional", system: "Sistema", unsure: "Não sei ainda" },
    hasSite: "Já tem site?",
    yes: "Sim",
    no: "Não",
    siteUrl: "Endereço do seu site",
    siteUrlHint: "Te mando, de graça, ideias de como ele pode mostrar melhor o seu trabalho.",
    siteUrlPlaceholder: "meusite.com.br",
    business: "Tipo de negócio",
    businessPlaceholder: "Ex.: clínica odontológica",
    deadline: "Prazo desejado",
    deadlines: { asap: "O quanto antes", month: "Em até 1 mês", quarter: "Em 1 a 3 meses", flexible: "Sem pressa" },
    budget: "Faixa de investimento",
    budgetUnsure: "Ainda não sei",
    budgetUpTo: "Até {max}",
    budgetBetween: "{min} a {max}",
    budgetAbove: "Acima de {min}",
    message: "Quer contar mais alguma coisa?",
    messagePlaceholder: "Referências, ideias, dúvidas...",
    optional: "opcional",
    package: "Pacote escolhido",
    removePackage: "Remover pacote",
    consent: "Concordo em ser contatado sobre este pedido, conforme o",
    privacy: "aviso de privacidade",
    next: "Continuar",
    back: "Voltar",
    submitWhatsapp: "Enviar pelo WhatsApp",
    submitEmail: "Enviar pedido por e-mail",
    errors: {
      name: "Digite seu nome.",
      phone: "Digite um WhatsApp com DDD, ex.: (48) 99999-9999.",
      need: "Escolha uma opção.",
      url: "Digite um endereço válido, ex.: meusite.com.br",
      consent: "Preciso da sua autorização para entrar em contato.",
    },
    successTitle: "Pedido pronto!",
    responseIn: " em até {hours}h úteis",
    successWhatsapp: "Abri o WhatsApp com seu pedido escrito. É só tocar em enviar que eu respondo{response}.",
    successEmail: "Abri seu e-mail com o pedido escrito. É só enviar que eu respondo{response}.",
    reopenWhatsapp: "Abrir o WhatsApp de novo",
    reopenEmail: "Abrir o e-mail de novo",
    emailFallback: "Não abriu? Copie o pedido abaixo e envie para {email}.",
    sendError: "Não consegui abrir o aplicativo. Copie o pedido abaixo e me envie por onde preferir:",
    restart: "Fazer outro pedido",
    summary: {
      intro: "Oi Theo! Quero um orçamento de site.",
      name: "Nome",
      phone: "WhatsApp",
      need: "Preciso de",
      package: "Pacote",
      business: "Negócio",
      site: "Site atual",
      audit: "Quero ver como meu site pode vender mais",
      deadline: "Prazo",
      budget: "Investimento",
      message: "Mensagem",
      source: "Origem",
      emailSubject: "Pedido de orçamento de site",
    },
  },
  whatsapp: {
    generic: "Oi Theo, vim pelo site e quero um site",
    promo: "Oi Theo, quero uma vaga do lote de fim de ano",
    plans: {
      essencial: "Oi Theo, quero o plano Essencial",
      profissional: "Oi Theo, quero o plano Profissional",
      completo: "Oi Theo, quero o plano Completo",
      "sob-medida": "Oi Theo, quero um projeto sob medida",
    },
    floatLabel: "Chamar no WhatsApp",
  },
  footer: {
    tagline: "Criação de sites e landing pages em Palhoça/SC, para todo o Brasil.",
    privacy: "Aviso de privacidade",
    cookies: "Preferências de cookies",
    portfolio: "Portfólio",
    rights: "Todos os direitos reservados.",
  },
  consent: {
    text: "Uso cookies de medição para saber quais páginas ajudam mais. Você escolhe.",
    accept: "Aceitar",
    reject: "Recusar",
    privacy: "Saiba mais",
  },
  privacy: {
    title: "Aviso de privacidade",
    updated: "Atualizado em dezembro de 2026",
    back: "Voltar para a página",
    sections: [
      {
        title: "Quem cuida dos seus dados",
        text: "Theo Stracke, desenvolvedor em Palhoça/SC. Contato: {email}.",
      },
      {
        title: "O que eu coleto",
        text: "Apenas o que você preenche no pedido de orçamento (nome, WhatsApp, informações sobre o projeto) e, se você aceitar os cookies, dados anônimos de navegação.",
      },
      {
        title: "Para que eu uso",
        text: "Para responder ao seu pedido e enviar a proposta. Os dados de navegação servem só para entender quais partes da página funcionam melhor. Nada é vendido ou repassado.",
      },
      {
        title: "Como o pedido chega até mim",
        text: "O formulário monta uma mensagem e abre o seu WhatsApp ou o seu e-mail: você vê o texto e decide enviar. Nada fica salvo neste site.",
      },
      {
        title: "Cookies",
        text: "Cookies de medição (Google Analytics e Meta Pixel) só são carregados se você clicar em Aceitar. Você pode mudar de ideia a qualquer momento em Preferências de cookies, no rodapé.",
      },
      {
        title: "Seus direitos (LGPD)",
        text: "Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail {email}.",
      },
    ],
  },
};

const en: SalesCopy = {
  meta: {
    title: "Website & Landing Page Design | Theo Stracke",
    description:
      "Fast, beautiful websites and landing pages built to sell. Based in Palhoça, Florianópolis (Brazil), working remotely. Get a free quote.",
    ogEyebrow: "Website design · Brazil",
    ogTitle: "Websites that bring in clients, not just a business card.",
  },
  nav: {
    skip: "Skip to content",
    home: "Back to portfolio",
    whatsapp: "WhatsApp",
    quote: "Free quote",
    language: "Language",
  },
  promo: {
    label: "Year-end batch:",
    text: "20% OFF website setup until {date} · only 7 spots",
    cta: "Claim my spot",
  },
  hero: {
    eyebrow: "Website design · Palhoça, Brazil",
    title: "Your website on your own domain. First version in 3 business days.",
    subtitle: "For anyone who sells on Instagram and wants to stop relying on Linktree.",
    ctaPrimary: "I want my website",
    ctaSecondary: "I already have a site: show me how it can sell more",
    response: "Reply within {hours} business hours",
    nationwide: "Working remotely",
    location: "Palhoça, Brazil",
    mockupMobileAlt: "{name} website open on a phone",
  },
  proof: { label: "Delivered projects", delivered: "{count} websites delivered" },
  problem: {
    eyebrow: "The problem",
    title: "Your clients look you up on Google. What do they find?",
    pains: [
      "Nothing, or just an Instagram that leaves out the essentials.",
      "A slow site that takes forever on mobile, so they give up.",
      "An amateur-looking site that doesn't earn their trust.",
      "No easy way to reach you, so they go to a competitor.",
    ],
    closing: "Each of these costs you clients every day. A professional website fixes all four at once.",
  },
  solution: {
    eyebrow: "What you get",
    title: "A professional website that works for you.",
    items: [
      { title: "Loads fast on mobile", text: "Most of your clients will see you on their phone." },
      { title: "Shows up on Google", text: "SEO structure ready so people can find you." },
      { title: "Direct button to your WhatsApp", text: "Clients reach you in a single tap." },
      { title: "One-of-a-kind design", text: "No template that looks like your competitor's." },
      { title: "No tech skills needed", text: "I handle the domain, hosting and launch." },
      { title: "Support after launch", text: "I stay around to answer questions and make tweaks." },
    ],
    supportWithDays: "{days} days of free adjustments after launch.",
  },
  cases: {
    eyebrow: "Portfolio",
    title: "Websites already live.",
    systemsLabel: "I also build custom software",
    challenge: "Challenge",
    solution: "What I did",
    result: "Result",
    live: "See it live",
    caseStudy: "View case",
    footnote: "I built this page too. Does it load fast on your phone?",
    items: {
      isabelly: {
        name: "Isabelly Design",
        segment: "Marketing and design",
        challenge: "Bring identity, manifesto, areas of expertise and career together in one place, true to the brand.",
        solution:
          "A single page with an organic green-and-cream identity, bold typography and smooth scroll animations.",
        result: null,
        alt: "Home page of the Isabelly Design website",
      },
      sisced: {
        name: "SisCeD",
        segment: "Certificates and scheduling · Rede Vellum",
        challenge: "Modernize Rede Vellum's internal workflows for scheduling and digital certificates.",
        solution: "A web system built end to end, managing appointments and digital certificates.",
        result: "Modernized internal workflows and less time spent on administrative tasks.",
        alt: "Scheduling panel of the SisCeD system",
      },
      despafacil: {
        name: "DespaFácil",
        segment: "Digital dispatch platform",
        challenge: "Take dispatching digital, securely and with room to grow.",
        solution: "A platform with a multi-flow admin panel, secure login and a responsive interface.",
        result: null,
        alt: "Admin panel of the DespaFácil system",
      },
    },
  },
  audience: {
    eyebrow: "Who it's for",
    title: "Made for people who make a living serving others well.",
    text: "Tap your field and the quote form starts pre-filled.",
    groups: [
      { title: "Independent professionals", segments: ["Dentist", "Lawyer", "Psychologist", "Architect"] },
      { title: "Creatives", segments: ["Designer", "Photographer", "Artist"] },
      { title: "Services and retail", segments: ["Service provider", "Small business", "Local shop"] },
      { title: "Launches", segments: ["Product launch", "Digital product"] },
    ],
  },
  pricing: {
    eyebrow: "Plans",
    title: "Pick your starting point.",
    creation: "Setup",
    value: "Price",
    was: "Was",
    now: "now",
    promoTag: "year-end price",
    installments: "or {count}x {value}",
    monthly: "Monthly fee: {value}",
    onRequest: "On request",
    featured: "Most popular",
    plans: {
      essencial: {
        name: "Essential",
        description: "Single page: everything in one scroll.",
        example: "yourbusiness.com",
        includes: ["Custom design", "Mobile version", "WhatsApp button", "Basic SEO", "Launch on your domain"],
        ideal: "Ideal if you want to move off Linktree",
        cta: "I want Essential",
      },
      profissional: {
        name: "Professional",
        description: "Main page + up to 2 inner pages.",
        example: "+ /services, /contact",
        includes: ["Everything in Essential", "Contact form", "SEO on every page"],
        ideal: "Ideal if you need to explain your service well",
        cta: "I want Professional",
      },
      completo: {
        name: "Complete",
        description: "Main page + up to 5 inner pages.",
        example: "+ /about, /portfolio, /blog…",
        includes: ["Everything in Professional", "Blog or portfolio"],
        ideal: "Ideal if you want to be found on Google",
        cta: "I want Complete",
      },
      "sob-medida": {
        name: "Custom",
        description: "Web systems, client areas with login, integrations, dashboards and reports.",
        example: null,
        includes: [],
        ideal: null,
        cta: "Talk about my project",
      },
    },
  },
  monthly: {
    eyebrow: "Monthly fee",
    title: "What the monthly fee covers.",
    items: [
      "Fast, secure hosting",
      "Security certificate (the padlock in the browser)",
      "Direct support with me on WhatsApp",
      "Small text and image tweaks every month",
    ],
    domainQuestion: "What about the domain?",
    domainAnswer: "The first year of your .com.br is on me. After that, you renew it directly at registro.br, around R$ 40 a year.",
  },
  comparison: {
    eyebrow: "Why me",
    title: "Compare before you decide.",
    columns: ["Site builder (on your own)", "Big agency", "With me"],
    yes: "Yes",
    no: "No",
    rows: [
      { label: "Custom design", cells: ["no", "yes", "yes"] },
      { label: "Mobile speed", cells: ["Usually slow", "Varies", "Optimized"] },
      { label: "You talk directly to the maker", cells: ["none", "no", "yes"] },
      { label: "What you pay", cells: ["Monthly plan + your own hours building", "High", "Fixed price + monthly fee with support"] },
      { label: "Your time spent", cells: ["A lot", "Little", "Little"] },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "From first hello to a live website.",
    steps: [
      { strong: "You message me on WhatsApp.", rest: "" },
      { strong: "Quick briefing", rest: " about your business." },
      {
        strong: "In 3 business days",
        rest: ", the first version (counted from the finished briefing, with texts and images in hand).",
      },
      { strong: "Adjustments and site live", rest: " on your domain." },
    ],
    briefing: "Already hired me?",
    briefingCta: "Fill in the brief",
  },
  guarantee: {
    eyebrow: "No risk",
    title: "Revisions until you approve the layout.",
    text: "Nothing goes live without your yes. We fine-tune the design together until it's what you pictured.",
  },
  testimonials: { eyebrow: "Testimonials", title: "People who already have a site with me.", visit: "Visit site" },
  about: {
    eyebrow: "Who will build your site",
    title: "Nice to meet you, I'm Theo.",
    paragraphs: [
      "I'm a developer based in Palhoça, Brazil, with a degree in Systems Analysis and Development from Senac.",
      "I love seeing a small business gain a big-company presence online, and that's what I do: fast, beautiful websites designed to bring in contacts.",
      "You talk directly to me, from the first message to launch. No middlemen, nothing lost in translation.",
    ],
    photoAlt: "Photo of Theo Stracke, website developer",
    portfolio: "See my full portfolio",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions everyone asks.",
    items: [
      {
        q: "How much does a website cost?",
        a: "It depends on the number of pages, the features and how much content needs to be created. The packages above show the starting point; after a quick chat, I send a proposal with a fixed price.",
      },
      {
        q: "How long does it take?",
        a: "A landing page is ready sooner than a multi-page website. The exact timeline is in the proposal and starts once I have the texts and images I need.",
      },
      {
        q: "Do I need a domain and hosting? What's the monthly cost?",
        a: "You don't need anything beforehand. I help you register the domain (your site's address) and take care of hosting, which comes with your plan's monthly fee (see above what it covers).",
      },
      {
        q: "Will I be able to edit the site later?",
        a: "It depends on what you change often. If needed, I set up a simple way to edit texts and images; if changes are rare, I handle them. We define this in the proposal.",
      },
      {
        q: "What if I don't like the layout?",
        a: "You approve the layout before I start coding, and I revise it until you approve.",
      },
      {
        q: "Will my site show up on Google?",
        a: "Your site launches with the SEO structure in place: titles, descriptions, speed and setup so Google can find your pages. Ranking also depends on competition and content, but the foundation is right from day one.",
      },
      {
        q: "Does it work well on mobile?",
        a: "Yes. I design for mobile first, because that's how most of your clients will find you.",
      },
      {
        q: "How does payment work?",
        a: "Payment terms are spelled out in the proposal, before any work begins.",
      },
      {
        q: "Do you offer maintenance afterwards?",
        a: "Yes. After launch I stay available for adjustments, updates and new pages.",
      },
      {
        q: "I already have a website. Can you redo or improve it?",
        a: "Both. First I show you, for free, how your site could present your work better. Then you decide whether to adjust or rebuild it.",
      },
    ],
  },
  closing: {
    eyebrow: "Free quote",
    title: "Ready to start 2027 with a website?",
    text: "Message me on WhatsApp. I reply personally, no bots.",
    whatsappCta: "Chat on WhatsApp",
    auditTitle: "Already have a site? See how it can sell more.",
    auditText:
      "Tell me you already have a site and paste the address: I'll show you, for free, how it can make clients see your value at a glance.",
  },
  form: {
    progress: "Step {step} of 2",
    step1: "About you",
    step2: "About the project",
    name: "Your name",
    namePlaceholder: "What should I call you?",
    phone: "Your WhatsApp",
    phonePlaceholder: "(48) 99999-9999",
    need: "What do you need?",
    needs: { landing: "Landing page", site: "Professional website", system: "Software system", unsure: "Not sure yet" },
    hasSite: "Do you already have a website?",
    yes: "Yes",
    no: "No",
    siteUrl: "Your website address",
    siteUrlHint: "I'll send you free ideas on how it can show your work better.",
    siteUrlPlaceholder: "mysite.com",
    business: "Type of business",
    businessPlaceholder: "E.g. dental clinic",
    deadline: "Desired timeline",
    deadlines: {
      asap: "As soon as possible",
      month: "Within 1 month",
      quarter: "In 1 to 3 months",
      flexible: "No rush",
    },
    budget: "Budget range",
    budgetUnsure: "Not sure yet",
    budgetUpTo: "Up to {max}",
    budgetBetween: "{min} to {max}",
    budgetAbove: "Over {min}",
    message: "Anything else you'd like to share?",
    messagePlaceholder: "References, ideas, questions...",
    optional: "optional",
    package: "Selected package",
    removePackage: "Remove package",
    consent: "I agree to be contacted about this request, as described in the",
    privacy: "privacy notice",
    next: "Continue",
    back: "Back",
    submitWhatsapp: "Send via WhatsApp",
    submitEmail: "Send request by email",
    errors: {
      name: "Enter your name.",
      phone: "Enter a WhatsApp number with area code, e.g. (48) 99999-9999.",
      need: "Choose an option.",
      url: "Enter a valid address, e.g. mysite.com",
      consent: "I need your permission to contact you.",
    },
    successTitle: "Request ready!",
    responseIn: " within {hours} business hours",
    successWhatsapp: "I opened WhatsApp with your request written out. Just tap send and I'll reply{response}.",
    successEmail: "I opened your email with the request written out. Just send it and I'll reply{response}.",
    reopenWhatsapp: "Open WhatsApp again",
    reopenEmail: "Open email again",
    emailFallback: "Didn't open? Copy the request below and send it to {email}.",
    sendError: "I couldn't open the app. Copy the request below and send it to me however you prefer:",
    restart: "Make another request",
    summary: {
      intro: "Hi Theo! I'd like a website quote.",
      name: "Name",
      phone: "WhatsApp",
      need: "I need",
      package: "Package",
      business: "Business",
      site: "Current site",
      audit: "I'd like to see how my site can sell more",
      deadline: "Timeline",
      budget: "Budget",
      message: "Message",
      source: "Source",
      emailSubject: "Website quote request",
    },
  },
  whatsapp: {
    generic: "Hi Theo, I came from your website and I want a website",
    promo: "Hi Theo, I'd like a spot in the year-end batch",
    plans: {
      essencial: "Hi Theo, I want the Essential plan",
      profissional: "Hi Theo, I want the Professional plan",
      completo: "Hi Theo, I want the Complete plan",
      "sob-medida": "Hi Theo, I'd like a custom project",
    },
    floatLabel: "Chat on WhatsApp",
  },
  footer: {
    tagline: "Website and landing page design from Palhoça, Brazil.",
    privacy: "Privacy notice",
    cookies: "Cookie preferences",
    portfolio: "Portfolio",
    rights: "All rights reserved.",
  },
  consent: {
    text: "I use analytics cookies to learn which pages help the most. Your choice.",
    accept: "Accept",
    reject: "Decline",
    privacy: "Learn more",
  },
  privacy: {
    title: "Privacy notice",
    updated: "Updated December 2026",
    back: "Back to the page",
    sections: [
      { title: "Who handles your data", text: "Theo Stracke, developer in Palhoça, Brazil. Contact: {email}." },
      {
        title: "What I collect",
        text: "Only what you fill in on the quote request (name, WhatsApp, project details) and, if you accept cookies, anonymous browsing data.",
      },
      {
        title: "What I use it for",
        text: "To answer your request and send a proposal. Browsing data only helps me understand which parts of the page work best. Nothing is sold or shared.",
      },
      {
        title: "How your request reaches me",
        text: "The form builds a message and opens your WhatsApp or email: you see the text and decide whether to send it. Nothing is stored on this site.",
      },
      {
        title: "Cookies",
        text: "Analytics cookies (Google Analytics and Meta Pixel) only load if you click Accept. You can change your mind at any time under Cookie preferences, in the footer.",
      },
      {
        title: "Your rights (LGPD)",
        text: "You can request access to, correction of or deletion of your data at any time at {email}.",
      },
    ],
  },
};

const es: SalesCopy = {
  meta: {
    title: "Creación de Sitios y Landing Pages | Theo Stracke",
    description:
      "Creación de sitios web y landing pages rápidos, bonitos y hechos para vender. Desde Palhoça, Brasil, trabajo en remoto. Pide tu presupuesto gratis.",
    ogEyebrow: "Creación de sitios · Brasil",
    ogTitle: "Sitios que traen clientes, no solo una tarjeta de presentación.",
  },
  nav: {
    skip: "Saltar al contenido",
    home: "Volver al portafolio",
    whatsapp: "WhatsApp",
    quote: "Presupuesto gratis",
    language: "Idioma",
  },
  promo: {
    label: "Lote de fin de año:",
    text: "20% OFF en la creación hasta el {date} · solo 7 cupos",
    cta: "Asegurar mi cupo",
  },
  hero: {
    eyebrow: "Creación de sitios · Palhoça, Brasil",
    title: "Tu sitio con dominio propio. Primera versión en 3 días hábiles.",
    subtitle: "Para quien vende por Instagram y quiere dejar de depender de Linktree.",
    ctaPrimary: "Quiero mi sitio",
    ctaSecondary: "Ya tengo sitio: quiero ver cómo puede vender más",
    response: "Respuesta en hasta {hours}h hábiles",
    nationwide: "Trabajo en remoto",
    location: "Palhoça, Brasil",
    mockupMobileAlt: "Sitio de {name} abierto en el celular",
  },
  proof: { label: "Proyectos entregados", delivered: "{count} sitios entregados" },
  problem: {
    eyebrow: "El problema",
    title: "Tu cliente te busca en Google. ¿Qué encuentra?",
    pains: [
      "Nada, o solo un Instagram que no muestra lo esencial.",
      "Un sitio lento que tarda en abrir en el celular, y se rinde.",
      "Un sitio con aspecto amateur que no transmite confianza.",
      "Ninguna forma fácil de contactarte, y se va con la competencia.",
    ],
    closing:
      "Cada uno de estos detalles te cuesta clientes todos los días. Un sitio profesional resuelve los cuatro a la vez.",
  },
  solution: {
    eyebrow: "Lo que recibes",
    title: "Un sitio profesional que trabaja por ti.",
    items: [
      { title: "Abre rápido en el celular", text: "La mayoría de tus clientes te verá desde el celular." },
      { title: "Aparece en Google", text: "Estructura de SEO lista para que te encuentren." },
      { title: "Botón directo a tu WhatsApp", text: "El cliente te habla con un solo toque." },
      { title: "Diseño único", text: "Nada de plantillas iguales a las de la competencia." },
      { title: "No necesitas saber de tecnología", text: "Yo me encargo del dominio, el hosting y la publicación." },
      { title: "Soporte después de la entrega", text: "Sigo cerca para resolver dudas y hacer ajustes." },
    ],
    supportWithDays: "{days} días de ajustes incluidos después de la entrega.",
  },
  cases: {
    eyebrow: "Portafolio",
    title: "Sitios que ya están en línea.",
    systemsLabel: "También desarrollo sistemas a medida",
    challenge: "Desafío",
    solution: "Lo que hice",
    result: "Resultado",
    live: "Ver sitio en línea",
    caseStudy: "Ver caso",
    footnote: "Esta página también la hice yo. ¿Abre rápido en tu celular?",
    items: {
      isabelly: {
        name: "Isabelly Design",
        segment: "Marketing y diseño",
        challenge:
          "Reunir identidad, manifiesto, áreas de trabajo y trayectoria en un solo lugar, con la cara de la marca.",
        solution:
          "Página única con identidad orgánica en verde y crema, tipografía marcada y animaciones suaves al hacer scroll.",
        result: null,
        alt: "Página de inicio del sitio de Isabelly Design",
      },
      sisced: {
        name: "SisCeD",
        segment: "Certificados y citas · Rede Vellum",
        challenge: "Modernizar los flujos internos de citas y certificados digitales de la Rede Vellum.",
        solution: "Sistema web hecho de punta a punta, con gestión de citas y de certificados digitales.",
        result: "Flujos internos modernizados y menos tiempo dedicado a tareas administrativas.",
        alt: "Panel de citas del sistema SisCeD",
      },
      despafacil: {
        name: "DespaFácil",
        segment: "Plataforma de despacho digital",
        challenge: "Digitalizar el despacho con seguridad y espacio para crecer.",
        solution: "Plataforma con panel administrativo multiflujo, login seguro e interfaz responsiva.",
        result: null,
        alt: "Panel administrativo del sistema DespaFácil",
      },
    },
  },
  audience: {
    eyebrow: "Para quién es",
    title: "Hecho para quien vive de atender bien.",
    text: "Toca tu rubro y el presupuesto empieza ya completado.",
    groups: [
      { title: "Profesionales independientes", segments: ["Dentista", "Abogado", "Psicólogo", "Arquitecto"] },
      { title: "Creativos", segments: ["Diseñador", "Fotógrafo", "Artista"] },
      { title: "Servicios y comercio", segments: ["Prestador de servicios", "Pequeño negocio", "Comercio local"] },
      { title: "Lanzamientos", segments: ["Lanzamiento de producto", "Infoproducto"] },
    ],
  },
  pricing: {
    eyebrow: "Planes",
    title: "Elige tu punto de partida.",
    creation: "Creación",
    value: "Valor",
    was: "Antes",
    now: "ahora",
    promoTag: "en el lote",
    installments: "o {count}x {value}",
    monthly: "Mensualidad: {value}",
    onRequest: "A consultar",
    featured: "El más elegido",
    plans: {
      essencial: {
        name: "Esencial",
        description: "Página única: todo en un solo scroll.",
        example: "tunegocio.com",
        includes: [
          "Diseño exclusivo",
          "Versión para celular",
          "Botón de WhatsApp",
          "SEO básico",
          "Publicación en tu dominio",
        ],
        ideal: "Ideal para dejar Linktree",
        cta: "Quiero el Esencial",
      },
      profissional: {
        name: "Profesional",
        description: "Página principal + hasta 2 páginas internas.",
        example: "+ /servicios, /contacto",
        includes: ["Todo lo del Esencial", "Formulario de contacto", "SEO en cada página"],
        ideal: "Ideal para explicar bien tu servicio",
        cta: "Quiero el Profesional",
      },
      completo: {
        name: "Completo",
        description: "Página principal + hasta 5 páginas internas.",
        example: "+ /sobre, /portafolio, /blog…",
        includes: ["Todo lo del Profesional", "Blog o portafolio"],
        ideal: "Ideal para que te encuentren en Google",
        cta: "Quiero el Completo",
      },
      "sob-medida": {
        name: "A medida",
        description: "Sistemas web, área de clientes con login, integraciones, paneles e informes.",
        example: null,
        includes: [],
        ideal: null,
        cta: "Hablar de mi proyecto",
      },
    },
  },
  monthly: {
    eyebrow: "Mensualidad",
    title: "Qué cubre la mensualidad.",
    items: [
      "Hosting rápido y seguro",
      "Certificado de seguridad (el candado en el navegador)",
      "Soporte directo conmigo por WhatsApp",
      "Pequeños ajustes de texto e imagen cada mes",
    ],
    domainQuestion: "¿Y el dominio?",
    domainAnswer: "El primer año de tu .com.br corre por mi cuenta. Después lo renuevas directo en registro.br, por unos R$ 40 al año.",
  },
  comparison: {
    eyebrow: "Por qué conmigo",
    title: "Compara antes de decidir.",
    columns: ["Constructor de sitios (solo)", "Agencia grande", "Conmigo"],
    yes: "Sí",
    no: "No",
    rows: [
      { label: "Diseño exclusivo", cells: ["no", "yes", "yes"] },
      { label: "Velocidad en el celular", cells: ["Generalmente lento", "Varía", "Optimizado"] },
      { label: "Hablas directo con quien lo hace", cells: ["none", "no", "yes"] },
      { label: "Lo que pagas", cells: ["Plan mensual + tus horas armándolo", "Alto", "Precio cerrado + mensualidad con soporte"] },
      { label: "Tu tiempo invertido", cells: ["Mucho", "Poco", "Poco"] },
    ],
  },
  process: {
    eyebrow: "Cómo funciona",
    title: "Del primer hola al sitio en línea.",
    steps: [
      { strong: "Me escribes por WhatsApp.", rest: "" },
      { strong: "Briefing rápido", rest: " sobre tu negocio." },
      {
        strong: "En 3 días hábiles",
        rest: ", la primera versión (contando desde el briefing terminado, con textos e imágenes en mano).",
      },
      { strong: "Ajustes y sitio en línea", rest: " con tu dominio." },
    ],
    briefing: "¿Ya trabajamos juntos?",
    briefingCta: "Completar el briefing",
  },
  guarantee: {
    eyebrow: "Sin riesgo",
    title: "Revisiones hasta que apruebes el diseño.",
    text: "Nada se publica sin tu sí. Ajustamos el diseño juntos hasta que quede como lo imaginaste.",
  },
  testimonials: { eyebrow: "Testimonios", title: "Quienes ya tienen sitio conmigo.", visit: "Ver sitio" },
  about: {
    eyebrow: "Quién hará tu sitio",
    title: "Un gusto, soy Theo.",
    paragraphs: [
      "Soy desarrollador en Palhoça, Brasil, graduado en Análisis y Desarrollo de Sistemas por el Senac.",
      "Me gusta ver a un negocio pequeño ganar presencia de empresa grande en internet, y eso es lo que hago: sitios rápidos, bonitos y pensados para generar contactos.",
      "Hablas directo conmigo, del primer contacto a la publicación. Sin intermediarios ni teléfono descompuesto.",
    ],
    photoAlt: "Foto de Theo Stracke, desarrollador de sitios web",
    portfolio: "Ver mi portafolio completo",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Lo que todos preguntan.",
    items: [
      {
        q: "¿Cuánto cuesta un sitio?",
        a: "Depende de la cantidad de páginas, las funcionalidades y cuánto contenido hay que crear. Los paquetes de arriba muestran el punto de partida; tras una charla rápida, te envío una propuesta con valor cerrado.",
      },
      {
        q: "¿En cuánto tiempo está listo?",
        a: "Una landing page está lista antes que un sitio con varias páginas. El plazo exacto va en la propuesta y empieza a contar cuando tengo los textos e imágenes que necesito.",
      },
      {
        q: "¿Necesito dominio y hosting? ¿Cuánto cuesta por mes?",
        a: "No necesitas tener nada antes. Te ayudo a registrar el dominio (la dirección del sitio) y me encargo del hosting, que ya viene en la mensualidad de tu plan (arriba ves lo que cubre).",
      },
      {
        q: "¿Podré editar el sitio después?",
        a: "Depende de lo que quieras cambiar con frecuencia. Si hace falta, dejo una forma simple de editar textos e imágenes; si los cambios son raros, los hago yo. Lo definimos en la propuesta.",
      },
      {
        q: "¿Y si no me gusta el diseño?",
        a: "Apruebas el diseño antes de que empiece a programar, y hago revisiones hasta que lo apruebes.",
      },
      {
        q: "¿Mi sitio aparecerá en Google?",
        a: "El sitio sale con la estructura de SEO lista: títulos, descripciones, velocidad y configuración para que Google encuentre tus páginas. La posición también depende de la competencia y del contenido, pero la base queda bien desde el primer día.",
      },
      {
        q: "¿Funciona bien en el celular?",
        a: "Sí. Diseño pensando primero en el celular, porque por ahí llegará la mayoría de tus clientes.",
      },
      {
        q: "¿Cómo funciona el pago?",
        a: "Las condiciones de pago quedan claras en la propuesta, antes de empezar cualquier trabajo.",
      },
      {
        q: "¿Haces mantenimiento después?",
        a: "Sí. Después de la entrega sigo disponible para ajustes, actualizaciones y nuevas páginas.",
      },
      {
        q: "Ya tengo un sitio. ¿Lo rehaces o lo mejoras?",
        a: "Las dos cosas. Primero te muestro, gratis, cómo tu sitio puede presentar mejor tu trabajo. Después decides si conviene ajustarlo o rehacerlo.",
      },
    ],
  },
  closing: {
    eyebrow: "Presupuesto gratis",
    title: "¿Arrancamos 2027 con sitio web?",
    text: "Escríbeme por WhatsApp. Te respondo personalmente, sin bots.",
    whatsappCta: "Hablar por WhatsApp",
    auditTitle: "¿Ya tienes sitio? Mira cómo puede vender más.",
    auditText:
      "Marca que ya tienes sitio y pega la dirección: te muestro, gratis, cómo puede hacer que el cliente entienda tu valor con solo mirarlo.",
  },
  form: {
    progress: "Paso {step} de 2",
    step1: "Sobre ti",
    step2: "Sobre el proyecto",
    name: "Tu nombre",
    namePlaceholder: "¿Cómo te llamo?",
    phone: "Tu WhatsApp",
    phonePlaceholder: "(48) 99999-9999",
    need: "¿Qué necesitas?",
    needs: { landing: "Landing page", site: "Sitio profesional", system: "Sistema", unsure: "Todavía no sé" },
    hasSite: "¿Ya tienes sitio?",
    yes: "Sí",
    no: "No",
    siteUrl: "Dirección de tu sitio",
    siteUrlHint: "Te envío, gratis, ideas de cómo puede mostrar mejor tu trabajo.",
    siteUrlPlaceholder: "misitio.com",
    business: "Tipo de negocio",
    businessPlaceholder: "Ej.: clínica dental",
    deadline: "Plazo deseado",
    deadlines: { asap: "Lo antes posible", month: "En hasta 1 mes", quarter: "En 1 a 3 meses", flexible: "Sin prisa" },
    budget: "Rango de inversión",
    budgetUnsure: "Todavía no sé",
    budgetUpTo: "Hasta {max}",
    budgetBetween: "{min} a {max}",
    budgetAbove: "Más de {min}",
    message: "¿Quieres contar algo más?",
    messagePlaceholder: "Referencias, ideas, dudas...",
    optional: "opcional",
    package: "Paquete elegido",
    removePackage: "Quitar paquete",
    consent: "Acepto ser contactado sobre este pedido, según el",
    privacy: "aviso de privacidad",
    next: "Continuar",
    back: "Volver",
    submitWhatsapp: "Enviar por WhatsApp",
    submitEmail: "Enviar pedido por e-mail",
    errors: {
      name: "Escribe tu nombre.",
      phone: "Escribe un WhatsApp con código de área, ej.: (48) 99999-9999.",
      need: "Elige una opción.",
      url: "Escribe una dirección válida, ej.: misitio.com",
      consent: "Necesito tu autorización para contactarte.",
    },
    successTitle: "¡Pedido listo!",
    responseIn: " en hasta {hours}h hábiles",
    successWhatsapp: "Abrí WhatsApp con tu pedido escrito. Solo toca enviar y te respondo{response}.",
    successEmail: "Abrí tu e-mail con el pedido escrito. Solo envíalo y te respondo{response}.",
    reopenWhatsapp: "Abrir WhatsApp de nuevo",
    reopenEmail: "Abrir el e-mail de nuevo",
    emailFallback: "¿No se abrió? Copia el pedido de abajo y envíalo a {email}.",
    sendError: "No pude abrir la aplicación. Copia el pedido de abajo y envíamelo por donde prefieras:",
    restart: "Hacer otro pedido",
    summary: {
      intro: "¡Hola Theo! Quiero un presupuesto de sitio.",
      name: "Nombre",
      phone: "WhatsApp",
      need: "Necesito",
      package: "Paquete",
      business: "Negocio",
      site: "Sitio actual",
      audit: "Quiero ver cómo mi sitio puede vender más",
      deadline: "Plazo",
      budget: "Inversión",
      message: "Mensaje",
      source: "Origen",
      emailSubject: "Pedido de presupuesto de sitio",
    },
  },
  whatsapp: {
    generic: "Hola Theo, vine por el sitio y quiero un sitio web",
    promo: "Hola Theo, quiero un cupo del lote de fin de año",
    plans: {
      essencial: "Hola Theo, quiero el plan Esencial",
      profissional: "Hola Theo, quiero el plan Profesional",
      completo: "Hola Theo, quiero el plan Completo",
      "sob-medida": "Hola Theo, quiero un proyecto a medida",
    },
    floatLabel: "Hablar por WhatsApp",
  },
  footer: {
    tagline: "Creación de sitios y landing pages desde Palhoça, Brasil.",
    privacy: "Aviso de privacidad",
    cookies: "Preferencias de cookies",
    portfolio: "Portafolio",
    rights: "Todos los derechos reservados.",
  },
  consent: {
    text: "Uso cookies de medición para saber qué páginas ayudan más. Tú eliges.",
    accept: "Aceptar",
    reject: "Rechazar",
    privacy: "Saber más",
  },
  privacy: {
    title: "Aviso de privacidad",
    updated: "Actualizado en diciembre de 2026",
    back: "Volver a la página",
    sections: [
      { title: "Quién cuida tus datos", text: "Theo Stracke, desarrollador en Palhoça, Brasil. Contacto: {email}." },
      {
        title: "Qué recopilo",
        text: "Solo lo que completas en el pedido de presupuesto (nombre, WhatsApp, información del proyecto) y, si aceptas las cookies, datos anónimos de navegación.",
      },
      {
        title: "Para qué lo uso",
        text: "Para responder tu pedido y enviarte la propuesta. Los datos de navegación solo sirven para entender qué partes de la página funcionan mejor. Nada se vende ni se comparte.",
      },
      {
        title: "Cómo me llega tu pedido",
        text: "El formulario arma un mensaje y abre tu WhatsApp o tu e-mail: ves el texto y decides enviarlo. Nada queda guardado en este sitio.",
      },
      {
        title: "Cookies",
        text: "Las cookies de medición (Google Analytics y Meta Pixel) solo se cargan si haces clic en Aceptar. Puedes cambiar de idea en cualquier momento en Preferencias de cookies, en el pie de página.",
      },
      {
        title: "Tus derechos (LGPD)",
        text: "Puedes pedir acceso, corrección o eliminación de tus datos en cualquier momento por e-mail a {email}.",
      },
    ],
  },
};

export const salesCopy: Record<Locale, SalesCopy> = { pt, en, es };
