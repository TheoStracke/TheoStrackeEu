import { salesConfig, salesCopy, type PlanId } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "./format";

// ── Links de WhatsApp com mensagem pré-preenchida por origem ──

export type WhatsAppContext = "hero" | "header" | "float" | "closing" | "promo" | "plan";

interface WhatsAppLinkOptions {
  context: WhatsAppContext;
  lang: Locale;
  /** plano escolhido (contexto "plan") */
  plan?: PlanId;
}

/** Texto de cada origem (content/sites.ts → whatsapp). Sem origem específica: mensagem padrão. */
function messageFor({ context, lang, plan }: WhatsAppLinkOptions): string {
  const t = salesCopy[lang].whatsapp;
  if (context === "plan" && plan) return t.plans[plan];
  if (context === "promo") return t.promo;
  return t.generic;
}

/**
 * https://wa.me/{número}?text=... (texto codificado) — ou null se o número
 * não estiver configurado (os botões de WhatsApp se escondem sozinhos).
 */
export function buildWhatsAppLink(options: WhatsAppLinkOptions): string | null {
  const number = salesConfig.whatsappNumber;
  if (!number) return null;
  return whatsappUrl(number, messageFor(options));
}
