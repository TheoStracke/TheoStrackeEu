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
 *  Textos com {chaves} recebem valores na hora de renderizar
 *  (ex.: "Resposta em {time}" → "Resposta em até 24h úteis").
 */

import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

// ── 1. Configuração central ──────────────────────────────────────────────────

export const salesConfig = {
  /**
   * TODO: número do WhatsApp só com dígitos, com DDI + DDD. Ex.: "5548999999999".
   * Enquanto for null, todos os botões de WhatsApp ficam ocultos e o formulário
   * envia o pedido por e-mail.
   */
  whatsappNumber: null as string | null,
  email: CONTACT.email,
  instagram: { handle: "@ts.builds", url: "https://instagram.com/ts.builds" },
  linkedin: CONTACT.linkedin,
  /** TODO: em quantas horas úteis você responde (ex.: 24). null = a frase não aparece. */
  responseHours: null as number | null,
  /** TODO: em quantas horas úteis a proposta sai depois da conversa (ex.: 48). */
  proposalHours: null as number | null,
  /** TODO: dias de ajustes gratuitos depois da entrega (ex.: 30). */
  supportDays: null as number | null,
  /** TODO: parcelamento em até N vezes (ex.: 3). null = a linha não aparece. */
  installments: null as number | null,
  /** TODO: % de entrada para começar (ex.: 50). null = a linha não aparece. */
  downPaymentPercent: null as number | null,
  /**
   * Escassez REAL apenas. Ex.: { count: 3, month: 1 } → "Agenda de janeiro: 3 vagas."
   * Atualize todo mês ou deixe null (nada aparece). Nunca use número fictício.
   */
  monthlySlots: null as { count: number; month: number } | null,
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

// ── 2. Pacotes ───────────────────────────────────────────────────────────────

export type PackageId = "landing" | "site" | "custom";

export interface PackageData {
  id: PackageId;
  /** TODO: preço "a partir de" em reais (ex.: 1500). null = "Sob consulta". */
  priceFrom: number | null;
  /** TODO: prazo em dias úteis (ex.: 10). null = a linha não aparece. */
  deliveryDays: number | null;
  /** TODO: rodadas de revisão incluídas (ex.: 2). null = a linha não aparece. */
  revisions: number | null;
  /** TODO: limite de páginas (só no Site Profissional; ex.: 5). */
  maxPages: number | null;
  /** O do meio fica em destaque (ancoragem). */
  featured: boolean;
}

export const packages: PackageData[] = [
  { id: "landing", priceFrom: null, deliveryDays: null, revisions: null, maxPages: null, featured: false },
  { id: "site", priceFrom: null, deliveryDays: null, revisions: null, maxPages: null, featured: true },
  // "Sob medida" é sempre sob consulta: deixe priceFrom null
  { id: "custom", priceFrom: null, deliveryDays: null, revisions: null, maxPages: null, featured: false },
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
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    /** acrescentado ao subtítulo quando o pacote Landing tem prazo */
    deadline: string;
    ctaPrimary: string;
    ctaWhatsapp: string;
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
    text: string;
    from: string;
    onRequest: string;
    featured: string;
    delivery: string;
    revisions: string;
    pages: string;
    cta: string;
    askWhatsapp: string;
    installments: string;
    downPayment: string;
    slots: string;
    packages: Record<PackageId, { name: string; description: string; includes: string[] }>;
  };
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
    steps: { title: string; text: string; time: string }[];
    /** prazo do passo 2 quando proposalHours está preenchido */
    proposalTime: string;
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
    whatsappTitle: string;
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
  dock: { whatsapp: string; quote: string };
  whatsapp: { hero: string; package: string; generic: string };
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
  hero: {
    eyebrow: "Criação de sites · Palhoça/SC",
    title: "Criação de sites e landing pages rápidos, bonitos e feitos para vender.",
    subtitle:
      "Crio sites e landing pages sob medida para profissionais e pequenos negócios. Prontos para o celular, para o Google e para o WhatsApp.",
    deadline: " Landing pages em até {days} dias úteis.",
    ctaPrimary: "Quero meu orçamento grátis",
    ctaWhatsapp: "Falar no WhatsApp",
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
    eyebrow: "Pacotes e investimento",
    title: "Escolha o ponto de partida.",
    text: "Todo projeto recebe uma proposta fechada, sem surpresas no meio do caminho.",
    from: "A partir de",
    onRequest: "Sob consulta",
    featured: "Mais escolhido",
    delivery: "Prazo: {days} dias úteis",
    revisions: "{count} rodadas de revisão",
    pages: "Até {count} páginas",
    cta: "Quero este",
    askWhatsapp: "Perguntar no WhatsApp",
    installments: "Parcelamento em até {count}x",
    downPayment: "{percent}% para começar, o resto na entrega",
    slots: "Agenda de {month}: {count} vagas.",
    packages: {
      landing: {
        name: "Landing Page",
        description: "Uma página focada em uma oferta ou serviço, feita para transformar visita em contato.",
        includes: [
          "Design exclusivo",
          "Versão para celular",
          "Botão de WhatsApp",
          "SEO básico para o Google",
          "Publicação no seu domínio",
        ],
      },
      site: {
        name: "Site Profissional",
        description: "Seu negócio completo na internet: serviços, portfólio e contato. Blog opcional.",
        includes: [
          "Tudo da Landing Page",
          "Várias páginas (serviços, sobre, portfólio)",
          "Blog opcional",
          "Formulário de contato",
          "Estrutura de SEO por página",
        ],
      },
      custom: {
        name: "Sob medida",
        description: "Sistemas, área de cliente e integrações para quem precisa de mais do que um site.",
        includes: ["Sistemas web", "Área de cliente com login", "Integrações com outras ferramentas", "Painéis e relatórios"],
      },
    },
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
      { label: "Preço", cells: ["Mensalidade eterna", "Alto", "Justo e transparente"] },
      { label: "Seu tempo gasto", cells: ["Muito", "Pouco", "Pouco"] },
    ],
  },
  process: {
    eyebrow: "Como funciona",
    title: "Do primeiro oi ao site no ar.",
    steps: [
      { title: "Conversa rápida", text: "Pelo WhatsApp ou pelo formulário. Você conta o que precisa.", time: "5 min" },
      { title: "Proposta", text: "Envio escopo, prazo e valor por escrito, sem letras miúdas.", time: "" },
      {
        title: "Design e desenvolvimento",
        text: "Você aprova o layout antes de eu programar. Depois da aprovação, envio um briefing completo para afinar cada detalhe.",
        time: "",
      },
      {
        title: "Publicação",
        text: "Site no ar, ajustes inclusos e orientação para você usar com tranquilidade.",
        time: "",
      },
    ],
    proposalTime: "Até {hours}h úteis",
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
        a: "Não precisa ter nada antes. Eu te ajudo a registrar o domínio (o endereço do site) e cuido da hospedagem. Os custos desses serviços são de terceiros e ficam detalhados na proposta, sem mensalidade escondida.",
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
        a: "Os dois. Primeiro eu analiso o que você já tem (de graça) e digo o que vale manter, melhorar ou refazer.",
      },
    ],
  },
  closing: {
    eyebrow: "Orçamento grátis",
    title: "Vamos tirar seu site do papel?",
    text: "Leva menos de 1 minuto. Eu leio cada pedido pessoalmente e respondo com os próximos passos.",
    whatsappTitle: "Prefere conversar?",
    whatsappCta: "Me chame no WhatsApp",
    auditTitle: "Já tem site? Análise gratuita.",
    auditText: "Marque que já tem site e cole o endereço: eu devolvo um diagnóstico curto do que pode melhorar.",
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
    siteUrlHint: "Eu faço uma análise gratuita e te mando um diagnóstico curto.",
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
    successWhatsapp:
      "Abri o WhatsApp com seu pedido escrito. É só tocar em enviar que eu respondo{response}.",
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
      audit: "Quero a análise gratuita do meu site",
      deadline: "Prazo",
      budget: "Investimento",
      message: "Mensagem",
      source: "Origem",
      emailSubject: "Pedido de orçamento de site",
    },
  },
  dock: { whatsapp: "WhatsApp", quote: "Orçamento grátis" },
  whatsapp: {
    hero: "Oi Theo! Vi sua página e quero um orçamento de site.",
    package: "Oi Theo! Tenho interesse no pacote {package}.",
    generic: "Oi Theo! Quero conversar sobre um site.",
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
  hero: {
    eyebrow: "Website design · Palhoça, Brazil",
    title: "Website and landing page design that's fast, beautiful and built to sell.",
    subtitle:
      "I build custom websites and landing pages for professionals and small businesses. Ready for mobile, for Google and for WhatsApp.",
    deadline: " Landing pages in up to {days} business days.",
    ctaPrimary: "Get my free quote",
    ctaWhatsapp: "Chat on WhatsApp",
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
        solution: "A single page with an organic green-and-cream identity, bold typography and smooth scroll animations.",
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
    eyebrow: "Packages and pricing",
    title: "Pick your starting point.",
    text: "Every project gets a fixed proposal, with no surprises along the way.",
    from: "Starting at",
    onRequest: "On request",
    featured: "Most popular",
    delivery: "Timeline: {days} business days",
    revisions: "{count} revision rounds",
    pages: "Up to {count} pages",
    cta: "I want this one",
    askWhatsapp: "Ask on WhatsApp",
    installments: "Pay in up to {count} installments",
    downPayment: "{percent}% to start, the rest on delivery",
    slots: "{month} schedule: {count} spots.",
    packages: {
      landing: {
        name: "Landing Page",
        description: "One page focused on a single offer or service, built to turn visits into contacts.",
        includes: ["Custom design", "Mobile version", "WhatsApp button", "Basic SEO for Google", "Launch on your domain"],
      },
      site: {
        name: "Professional Website",
        description: "Your whole business online: services, portfolio and contact. Optional blog.",
        includes: [
          "Everything in Landing Page",
          "Multiple pages (services, about, portfolio)",
          "Optional blog",
          "Contact form",
          "Per-page SEO structure",
        ],
      },
      custom: {
        name: "Custom",
        description: "Systems, client areas and integrations for when you need more than a website.",
        includes: ["Web systems", "Client area with login", "Integrations with other tools", "Dashboards and reports"],
      },
    },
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
      { label: "Price", cells: ["Endless subscription", "High", "Fair and transparent"] },
      { label: "Your time spent", cells: ["A lot", "Little", "Little"] },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "From first hello to a live website.",
    steps: [
      { title: "Quick chat", text: "On WhatsApp or through the form. Tell me what you need.", time: "5 min" },
      { title: "Proposal", text: "Scope, timeline and price in writing, no fine print.", time: "" },
      {
        title: "Design and development",
        text: "You approve the layout before I code it. After approval, I send a detailed brief to get every detail right.",
        time: "",
      },
      { title: "Launch", text: "Site live, adjustments included and guidance so you can use it with confidence.", time: "" },
    ],
    proposalTime: "Within {hours} business hours",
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
        a: "You don't need anything beforehand. I help you register the domain (your site's address) and take care of hosting. Those are third-party costs, detailed in the proposal, with no hidden fees.",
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
        a: "Both. First I review what you have (for free) and tell you what's worth keeping, improving or rebuilding.",
      },
    ],
  },
  closing: {
    eyebrow: "Free quote",
    title: "Shall we get your website off the ground?",
    text: "It takes less than a minute. I read every request myself and reply with the next steps.",
    whatsappTitle: "Rather talk?",
    whatsappCta: "Message me on WhatsApp",
    auditTitle: "Already have a site? Free review.",
    auditText: "Tell me you already have a site and paste the address: I'll send back a short diagnosis of what to improve.",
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
    siteUrlHint: "I'll review it for free and send you a short diagnosis.",
    siteUrlPlaceholder: "mysite.com",
    business: "Type of business",
    businessPlaceholder: "E.g. dental clinic",
    deadline: "Desired timeline",
    deadlines: { asap: "As soon as possible", month: "Within 1 month", quarter: "In 1 to 3 months", flexible: "No rush" },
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
      audit: "I'd like the free review of my site",
      deadline: "Timeline",
      budget: "Budget",
      message: "Message",
      source: "Source",
      emailSubject: "Website quote request",
    },
  },
  dock: { whatsapp: "WhatsApp", quote: "Free quote" },
  whatsapp: {
    hero: "Hi Theo! I saw your page and I'd like a website quote.",
    package: "Hi Theo! I'm interested in the {package} package.",
    generic: "Hi Theo! I'd like to talk about a website.",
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
  hero: {
    eyebrow: "Creación de sitios · Palhoça, Brasil",
    title: "Creación de sitios y landing pages rápidos, bonitos y hechos para vender.",
    subtitle:
      "Creo sitios y landing pages a medida para profesionales y pequeños negocios. Listos para el celular, para Google y para WhatsApp.",
    deadline: " Landing pages en hasta {days} días hábiles.",
    ctaPrimary: "Quiero mi presupuesto gratis",
    ctaWhatsapp: "Hablar por WhatsApp",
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
    closing: "Cada uno de estos detalles te cuesta clientes todos los días. Un sitio profesional resuelve los cuatro a la vez.",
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
        challenge: "Reunir identidad, manifiesto, áreas de trabajo y trayectoria en un solo lugar, con la cara de la marca.",
        solution: "Página única con identidad orgánica en verde y crema, tipografía marcada y animaciones suaves al hacer scroll.",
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
    eyebrow: "Paquetes e inversión",
    title: "Elige tu punto de partida.",
    text: "Cada proyecto recibe una propuesta cerrada, sin sorpresas en el camino.",
    from: "Desde",
    onRequest: "A consultar",
    featured: "El más elegido",
    delivery: "Plazo: {days} días hábiles",
    revisions: "{count} rondas de revisión",
    pages: "Hasta {count} páginas",
    cta: "Quiero este",
    askWhatsapp: "Preguntar por WhatsApp",
    installments: "Hasta {count} cuotas",
    downPayment: "{percent}% para empezar, el resto en la entrega",
    slots: "Agenda de {month}: {count} cupos.",
    packages: {
      landing: {
        name: "Landing Page",
        description: "Una página enfocada en una oferta o servicio, hecha para convertir visitas en contactos.",
        includes: [
          "Diseño exclusivo",
          "Versión para celular",
          "Botón de WhatsApp",
          "SEO básico para Google",
          "Publicación en tu dominio",
        ],
      },
      site: {
        name: "Sitio Profesional",
        description: "Tu negocio completo en internet: servicios, portafolio y contacto. Blog opcional.",
        includes: [
          "Todo lo de la Landing Page",
          "Varias páginas (servicios, sobre mí, portafolio)",
          "Blog opcional",
          "Formulario de contacto",
          "Estructura de SEO por página",
        ],
      },
      custom: {
        name: "A medida",
        description: "Sistemas, área de clientes e integraciones para quien necesita más que un sitio.",
        includes: ["Sistemas web", "Área de clientes con login", "Integraciones con otras herramientas", "Paneles e informes"],
      },
    },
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
      { label: "Precio", cells: ["Mensualidad eterna", "Alto", "Justo y transparente"] },
      { label: "Tu tiempo invertido", cells: ["Mucho", "Poco", "Poco"] },
    ],
  },
  process: {
    eyebrow: "Cómo funciona",
    title: "Del primer hola al sitio en línea.",
    steps: [
      { title: "Charla rápida", text: "Por WhatsApp o por el formulario. Me cuentas lo que necesitas.", time: "5 min" },
      { title: "Propuesta", text: "Te envío alcance, plazo y valor por escrito, sin letra chica.", time: "" },
      {
        title: "Diseño y desarrollo",
        text: "Apruebas el diseño antes de que lo programe. Tras la aprobación, te envío un briefing completo para afinar cada detalle.",
        time: "",
      },
      { title: "Publicación", text: "Sitio en línea, ajustes incluidos y orientación para usarlo con tranquilidad.", time: "" },
    ],
    proposalTime: "Hasta {hours}h hábiles",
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
        a: "No necesitas tener nada antes. Te ayudo a registrar el dominio (la dirección del sitio) y me encargo del hosting. Esos costos son de terceros y van detallados en la propuesta, sin mensualidades ocultas.",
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
        a: "Las dos cosas. Primero analizo lo que ya tienes (gratis) y te digo qué conviene mantener, mejorar o rehacer.",
      },
    ],
  },
  closing: {
    eyebrow: "Presupuesto gratis",
    title: "¿Hacemos realidad tu sitio?",
    text: "Toma menos de 1 minuto. Leo cada pedido personalmente y respondo con los próximos pasos.",
    whatsappTitle: "¿Prefieres conversar?",
    whatsappCta: "Escríbeme por WhatsApp",
    auditTitle: "¿Ya tienes sitio? Análisis gratis.",
    auditText: "Marca que ya tienes sitio y pega la dirección: te devuelvo un diagnóstico corto de lo que se puede mejorar.",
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
    siteUrlHint: "Hago un análisis gratis y te envío un diagnóstico corto.",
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
      audit: "Quiero el análisis gratis de mi sitio",
      deadline: "Plazo",
      budget: "Inversión",
      message: "Mensaje",
      source: "Origen",
      emailSubject: "Pedido de presupuesto de sitio",
    },
  },
  dock: { whatsapp: "WhatsApp", quote: "Presupuesto gratis" },
  whatsapp: {
    hero: "¡Hola Theo! Vi tu página y quiero un presupuesto de sitio.",
    package: "¡Hola Theo! Me interesa el paquete {package}.",
    generic: "¡Hola Theo! Quiero hablar sobre un sitio.",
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
