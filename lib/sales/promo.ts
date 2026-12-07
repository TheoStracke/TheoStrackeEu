import { htmlLang, type Locale } from "@/lib/i18n";

// ── Lote promocional da página de vendas ──
//
// ÚNICA constante que controla a promoção: enquanto a data não passar, a faixa
// do topo aparece e os cards mostram o preço do lote com o preço cheio riscado.
// Depois dela, a faixa some e os cards voltam ao preço cheio — sem mexer em
// código. O servidor regenera a página de hora em hora (revalidate em
// /sites/page.tsx) e o navegador confere o relógio na hora (PromoSwitch).
//
// Arquivo sem dependência de conteúdo: é importado também no cliente.

export const PROMO_ENDS_AT = "2026-12-18T23:59:59-03:00";

const endsAt = Date.parse(PROMO_ENDS_AT);

export function isPromoActive(now: number = Date.now()): boolean {
  return now <= endsAt;
}

/** Milissegundos até o fim do lote (0 se já acabou). */
export function promoRemainingMs(now: number = Date.now()): number {
  return Math.max(0, endsAt - now);
}

/** Data de fim no idioma, no fuso de Brasília: "18/12" (pt, es) · "Dec 18" (en). */
export function formatPromoEnd(lang: Locale): string {
  const options: Intl.DateTimeFormatOptions =
    lang === "en"
      ? { month: "short", day: "numeric", timeZone: "America/Sao_Paulo" }
      : { day: "2-digit", month: "2-digit", timeZone: "America/Sao_Paulo" };
  return new Intl.DateTimeFormat(htmlLang[lang], options).format(endsAt);
}
