import { htmlLang, type Locale } from "@/lib/i18n";

// ── Formatação dos textos da página de vendas (content/sites.ts) ──

/** Troca {chave} pelos valores: fill("Até {n}h", { n: 24 }) → "Até 24h". */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** Valores em reais sem centavos (ex.: R$ 1.500), no formato do idioma. */
export function formatBRL(value: number, lang: Locale): string {
  return new Intl.NumberFormat(htmlLang[lang], { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(
    value,
  );
}

/** Nome do mês (1–12) no idioma, em minúsculas no pt/es como manda a gramática. */
export function monthName(month: number, lang: Locale): string {
  return new Intl.DateTimeFormat(htmlLang[lang], { month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(2000, month - 1, 1)),
  );
}

/** https://wa.me/{número}?text=... (sem depender do conteúdo: usado também no cliente). */
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
